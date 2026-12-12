"""Download endpoint for saved exports (use with a signed path)."""

from __future__ import annotations

from aiohttp import web

from homeassistant.components.http import HomeAssistantView
from homeassistant.core import HomeAssistant

from .const import DOMAIN


class ExportFileView(HomeAssistantView):
    """GET /api/frigate_cctv/file/<file.mp4> – attachment download of a finished export."""

    url = "/api/frigate_cctv/file/{file}"
    name = "api:frigate_cctv:file"
    requires_auth = True

    def __init__(self, hass: HomeAssistant) -> None:
        self.hass = hass

    async def get(self, request: web.Request, file: str) -> web.StreamResponse:
        mgr = self.hass.data[DOMAIN].get("exports")
        path = mgr.path_of(file) if mgr else None
        if path is None or not await self.hass.async_add_executor_job(path.is_file):
            return web.Response(status=404, text="not found")
        return web.FileResponse(
            path,
            headers={
                "Content-Type": "video/mp4",
                "Content-Disposition": f'attachment; filename="{file}"',
                "Cache-Control": "no-store",
            },
        )
