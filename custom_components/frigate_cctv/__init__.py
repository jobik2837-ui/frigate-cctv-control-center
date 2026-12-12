"""Frigate CCTV Control Center: registers a camera panel in Home Assistant."""

from __future__ import annotations

import json
from pathlib import Path

from homeassistant.components import frontend, panel_custom
from homeassistant.components.http import StaticPathConfig
from homeassistant.config_entries import ConfigEntry
from homeassistant.core import HomeAssistant

from . import websocket
from .const import (
    DOMAIN,
    PANEL_ICON,
    PANEL_TITLE,
    PANEL_URL_PATH,
    STATIC_URL,
    WEBCOMPONENT,
)
from .export_view import ExportFileView
from .exports import ExportManager
from .store import PanelStore

FRONTEND_DIR = Path(__file__).parent / "frontend"


def _version() -> str:
    manifest = json.loads((Path(__file__).parent / "manifest.json").read_text("utf-8"))
    return manifest["version"]


async def async_setup_entry(hass: HomeAssistant, entry: ConfigEntry) -> bool:
    """Set up the panel from a config entry."""
    store = PanelStore(hass)
    await store.async_load()
    domain_data = hass.data.setdefault(DOMAIN, {})
    domain_data["store"] = store
    exports = ExportManager(hass)
    await exports.async_start()
    domain_data["exports"] = exports

    version = await hass.async_add_executor_job(_version)
    if not domain_data.get("static_registered"):
        await hass.http.async_register_static_paths(
            [StaticPathConfig(STATIC_URL, str(FRONTEND_DIR), True)]
        )
        domain_data["static_registered"] = True
    if not domain_data.get("ws_registered"):
        websocket.async_register(hass)
        domain_data["ws_registered"] = True
        hass.http.register_view(ExportFileView(hass))

    await panel_custom.async_register_panel(
        hass,
        frontend_url_path=PANEL_URL_PATH,
        webcomponent_name=WEBCOMPONENT,
        sidebar_title=PANEL_TITLE,
        sidebar_icon=PANEL_ICON,
        # Version in the URL busts the app/browser cache after an update.
        module_url=f"{STATIC_URL}/frigate-cctv-panel.js?v={version}",
        embed_iframe=False,
        require_admin=False,
        config={"version": version},
    )
    return True


async def async_unload_entry(hass: HomeAssistant, entry: ConfigEntry) -> bool:
    """Remove the panel."""
    frontend.async_remove_panel(hass, PANEL_URL_PATH)
    exports = hass.data.get(DOMAIN, {}).pop("exports", None)
    if exports:
        await exports.async_stop()
    return True
