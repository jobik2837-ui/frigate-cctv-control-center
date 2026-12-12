"""Download endpoint for exports: streams the Frigate MP4 with a proper filename.

The Home Assistant app on Android hands downloads to the system download manager,
which needs a plain URL and a Content-Disposition filename. The panel signs this
URL with auth/sign_path (short lifetime); here we fetch the clip from the Frigate
integration's own proxy over loopback and stream it through without buffering.
"""

from __future__ import annotations

import re
from datetime import timedelta

from aiohttp import ClientTimeout, web

from homeassistant.components.http import HomeAssistantView
from homeassistant.components.http.auth import async_sign_path
from homeassistant.components.http.const import KEY_HASS_REFRESH_TOKEN_ID
from homeassistant.core import HomeAssistant
from homeassistant.helpers.aiohttp_client import async_get_clientsession

from .const import MAX_EXPORT_SECONDS

_NAME = re.compile(r"^[A-Za-z0-9_\-]{1,64}$")
_FILE = re.compile(r"[^A-Za-z0-9_\-.]")
CHUNK = 64 * 1024


class ExportView(HomeAssistantView):
    """GET /api/frigate_cctv/export/<instance>/<camera>/<start>/<end>?name=file.mp4"""

    url = "/api/frigate_cctv/export/{instance}/{camera}/{start}/{end}"
    name = "api:frigate_cctv:export"
    requires_auth = True

    def __init__(self, hass: HomeAssistant) -> None:
        self.hass = hass

    async def get(self, request: web.Request, instance: str, camera: str, start: str, end: str) -> web.StreamResponse:
        if not (_NAME.match(instance) and _NAME.match(camera) and start.isdigit() and end.isdigit()):
            return web.Response(status=400, text="bad request")
        s, e = int(start), int(end)
        if not 0 < e - s <= MAX_EXPORT_SECONDS:
            return web.Response(status=400, text="bad range")
        filename = _FILE.sub("", request.query.get("name", ""))[:100] or f"{camera}_{s}.mp4"
        if not filename.endswith(".mp4"):
            filename += ".mp4"

        refresh_token_id = request.get(KEY_HASS_REFRESH_TOKEN_ID)
        if refresh_token_id is None:
            return web.Response(status=401)
        path = async_sign_path(
            self.hass,
            f"/api/frigate/{instance}/recording/{camera}/start/{s}/end/{e}",
            timedelta(seconds=60),
            refresh_token_id=refresh_token_id,
        )
        api = self.hass.config.api
        scheme = "https" if api and api.use_ssl else "http"
        port = api.port if api else 8123
        session = async_get_clientsession(self.hass, verify_ssl=False)
        try:
            upstream = await session.get(
                f"{scheme}://127.0.0.1:{port}{path}",
                timeout=ClientTimeout(total=None, sock_connect=10, sock_read=120),
            )
        except Exception:  # noqa: BLE001 - report as gateway error, never leak details
            return web.Response(status=502, text="Frigate unavailable")
        async with upstream:
            ctype = upstream.headers.get("Content-Type", "")
            if upstream.status != 200 or "video" not in ctype:
                return web.Response(status=502, text=f"Frigate returned {upstream.status}")
            resp = web.StreamResponse(
                headers={
                    "Content-Type": "video/mp4",
                    "Content-Disposition": f'attachment; filename="{filename}"',
                    "Cache-Control": "no-store",
                }
            )
            if upstream.content_length:
                resp.content_length = upstream.content_length
            await resp.prepare(request)
            async for chunk in upstream.content.iter_chunked(CHUNK):
                await resp.write(chunk)
            await resp.write_eof()
            return resp
