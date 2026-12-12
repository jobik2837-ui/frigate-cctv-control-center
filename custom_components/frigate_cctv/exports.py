"""Server-side export queue.

Exports are fetched from the Frigate integration's MP4 proxy over loopback and saved
to <media>/cctv_exporty, so they survive, show up in HA's Media browser and can be
downloaded later (from the panel via a short-lived signed link, or from the PC).
Files are never deleted automatically; only an admin can delete one.
"""

from __future__ import annotations

import asyncio
import base64
import shutil
import logging
import os
import re
import time
import uuid
from dataclasses import asdict, dataclass, field
from datetime import timedelta
from pathlib import Path
from typing import Any

from aiohttp import ClientTimeout

from homeassistant.components.http.auth import async_sign_path
from homeassistant.core import HomeAssistant, callback
from homeassistant.helpers.aiohttp_client import async_get_clientsession
from homeassistant.helpers.storage import Store

from .const import DOMAIN

_LOGGER = logging.getLogger(__name__)
EXPORT_DIR_NAME = "cctv_exporty"
CHUNK = 256 * 1024
_FILE_OK = re.compile(r"^[A-Za-z0-9_\-.]{1,120}\.mp4$")


def safe_file_name(name: str) -> str:
    base = re.sub(r"[^A-Za-z0-9_\-.]", "", name)[:110] or "export"
    if not base.endswith(".mp4"):
        base += ".mp4"
    return base


@dataclass
class ExportJob:
    id: str
    camera: str
    title: str
    start: int
    end: int
    file: str
    status: str = "queued"  # queued | running | done | error
    bytes: int = 0
    error: str = ""
    created: float = field(default_factory=time.time)
    finished: float = 0
    user_id: str | None = None
    refresh_token_id: str | None = None

    def public(self) -> dict[str, Any]:
        d = asdict(self)
        d.pop("refresh_token_id", None)
        d.pop("user_id", None)
        return d


class ExportManager:
    """One export at a time; metadata persisted in .storage, files in media."""

    def __init__(self, hass: HomeAssistant, instance: str = "frigate") -> None:
        self.hass = hass
        self.instance = instance
        self._store: Store[dict[str, Any]] = Store(hass, 1, f"{DOMAIN}.exports")
        self.jobs: dict[str, ExportJob] = {}
        self._queue: asyncio.Queue[str] = asyncio.Queue()
        self._worker: asyncio.Task | None = None
        media = (hass.config.media_dirs or {}).get("local") or "/media"
        self.dir = Path(media) / EXPORT_DIR_NAME

    async def async_start(self) -> None:
        data = await self._store.async_load() or {}
        for raw in data.get("jobs", []):
            job = ExportJob(**{k: v for k, v in raw.items() if k in ExportJob.__dataclass_fields__})
            if job.status in ("queued", "running"):  # interrupted by a restart
                job.status, job.error = "error", "Přerušeno restartem Home Assistantu"
            self.jobs[job.id] = job
        await self.hass.async_add_executor_job(self._sync_with_disk)
        self._worker = self.hass.async_create_background_task(self._run(), f"{DOMAIN}_exports")

    async def async_stop(self) -> None:
        if self._worker:
            self._worker.cancel()

    def _sync_with_disk(self) -> None:
        self.dir.mkdir(parents=True, exist_ok=True)
        for job in self.jobs.values():
            if job.status == "done" and not (self.dir / job.file).exists():
                job.status, job.error = "error", "Soubor byl smazán mimo panel"

    @callback
    def _save(self) -> None:
        self._store.async_delay_save(lambda: {"jobs": [asdict(j) for j in self.jobs.values()]}, 1)

    def list(self) -> list[dict[str, Any]]:
        return [j.public() for j in sorted(self.jobs.values(), key=lambda j: j.created, reverse=True)]

    def path_of(self, file: str) -> Path | None:
        if not _FILE_OK.match(file):
            return None
        # The pattern forbids path separators, so the file always stays inside self.dir.
        return self.dir / file

    @callback
    def enqueue(self, camera: str, title: str, start: int, end: int, file: str,
                user_id: str | None, refresh_token_id: str | None) -> ExportJob:
        name = safe_file_name(file)
        stem, n = name[:-4], 1
        taken = {j.file for j in self.jobs.values()}
        while name in taken:
            n += 1
            name = f"{stem}_{n}.mp4"
        job = ExportJob(id=uuid.uuid4().hex[:12], camera=camera, title=title[:60], start=start, end=end,
                        file=name, user_id=user_id, refresh_token_id=refresh_token_id)
        self.jobs[job.id] = job
        self._queue.put_nowait(job.id)
        self._save()
        return job

    def _thumb_path(self, job: ExportJob) -> Path:
        return self.dir / ".nahledy" / f"{job.file[:-4]}.jpg"

    async def thumbnail(self, job_id: str) -> str | None:
        """Base64 JPEG preview of a finished export (made with ffmpeg on first use)."""
        job = self.jobs.get(job_id)
        if not job or job.status != "done":
            return None
        thumb = self._thumb_path(job)
        if not await self.hass.async_add_executor_job(thumb.exists):
            await self._make_thumb(job)
        try:
            data = await self.hass.async_add_executor_job(thumb.read_bytes)
        except OSError:
            return None
        return base64.b64encode(data).decode()

    async def _make_thumb(self, job: ExportJob) -> None:
        ffmpeg = await self.hass.async_add_executor_job(shutil.which, "ffmpeg")
        src, thumb = self.path_of(job.file), self._thumb_path(job)
        if not ffmpeg or src is None:
            return
        await self.hass.async_add_executor_job(lambda: thumb.parent.mkdir(parents=True, exist_ok=True))
        offset = str(max(0, min(5, (job.end - job.start) // 3)))
        proc = await asyncio.create_subprocess_exec(
            ffmpeg, "-hide_banner", "-loglevel", "error", "-y", "-ss", offset, "-i", str(src),
            "-frames:v", "1", "-vf", "scale=480:-2", "-q:v", "5", str(thumb),
            stdout=asyncio.subprocess.DEVNULL, stderr=asyncio.subprocess.DEVNULL,
        )
        try:
            await asyncio.wait_for(proc.wait(), 30)
        except TimeoutError:
            proc.kill()

    async def delete(self, job_id: str) -> bool:
        job = self.jobs.get(job_id)
        if not job or job.status in ("queued", "running"):
            return False
        p = self.path_of(job.file)
        thumb = self._thumb_path(job)
        if p:
            await self.hass.async_add_executor_job(lambda: p.unlink(missing_ok=True))
        await self.hass.async_add_executor_job(lambda: thumb.unlink(missing_ok=True))
        del self.jobs[job_id]
        self._save()
        return True

    async def _run(self) -> None:
        while True:
            job_id = await self._queue.get()
            job = self.jobs.get(job_id)
            if not job:
                continue
            try:
                await self._export(job)
            except asyncio.CancelledError:
                raise
            except Exception as err:  # noqa: BLE001
                job.status, job.error = "error", f"Export selhal: {type(err).__name__}"
                _LOGGER.warning("Export %s failed: %s", job.file, type(err).__name__)
            job.finished = time.time()
            self._save()

    async def _export(self, job: ExportJob) -> None:
        job.status = "running"
        self._save()
        if not job.refresh_token_id:
            raise RuntimeError("missing auth")
        path = async_sign_path(
            self.hass,
            f"/api/frigate/{self.instance}/recording/{job.camera}/start/{job.start}/end/{job.end}",
            timedelta(seconds=120),
            refresh_token_id=job.refresh_token_id,
        )
        api = self.hass.config.api
        scheme = "https" if api and api.use_ssl else "http"
        port = api.port if api else 8123
        session = async_get_clientsession(self.hass, verify_ssl=False)
        target = self.path_of(job.file)
        assert target is not None
        if await self.hass.async_add_executor_job(target.exists):  # untracked file with the same name
            job.file = f"{job.file[:-4]}_{job.id[:4]}.mp4"
            target = self.dir / job.file
        tmp = target.with_suffix(".part")
        async with session.get(f"{scheme}://127.0.0.1:{port}{path}",
                               timeout=ClientTimeout(total=None, sock_connect=10, sock_read=180)) as resp:
            ctype = resp.headers.get("Content-Type", "")
            if resp.status != 200 or "video" not in ctype:
                job.status, job.error = "error", f"Frigate vrátil chybu {resp.status}"
                return
            f = await self.hass.async_add_executor_job(open, tmp, "wb")
            try:
                async for chunk in resp.content.iter_chunked(CHUNK):
                    await self.hass.async_add_executor_job(f.write, chunk)
                    job.bytes += len(chunk)
            finally:
                await self.hass.async_add_executor_job(f.close)
        if job.bytes < 1024:
            await self.hass.async_add_executor_job(lambda: tmp.unlink(missing_ok=True))
            job.status, job.error = "error", "Frigate vrátil prázdný soubor"
            return
        await self.hass.async_add_executor_job(os.replace, tmp, target)
        job.status = "done"
        await self._make_thumb(job)
