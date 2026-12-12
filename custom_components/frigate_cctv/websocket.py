"""WebSocket API: read and update the panel configuration."""

from __future__ import annotations

from typing import Any

import voluptuous as vol

from homeassistant.components import websocket_api
from homeassistant.core import HomeAssistant, callback

from .const import DOMAIN, MAX_CAMERAS, MAX_EXPORT_SECONDS, MAX_NAME_LEN, MAX_SLOTS

CAMERA_NAME = vol.All(str, vol.Length(min=1, max=64), vol.Match(r"^[A-Za-z0-9_\-]+$"))
DISPLAY_NAME = vol.All(str, vol.Length(max=MAX_NAME_LEN))

def _export_total(value: dict[str, Any]) -> dict[str, Any]:
    if value["export"]["pre"] + value["export"]["post"] > MAX_EXPORT_SECONDS:
        raise vol.Invalid("export window longer than allowed")
    return value


CONFIG_SCHEMA = vol.All(vol.Schema(
    {
        vol.Required("slots"): vol.All(
            [vol.Any(None, CAMERA_NAME)], vol.Length(max=MAX_SLOTS)
        ),
        vol.Required("names"): vol.All(
            {CAMERA_NAME: DISPLAY_NAME}, vol.Length(max=MAX_CAMERAS)
        ),
        vol.Required("export"): {
            vol.Required("pre"): vol.All(int, vol.Range(min=0, max=MAX_EXPORT_SECONDS)),
            vol.Required("post"): vol.All(int, vol.Range(min=0, max=MAX_EXPORT_SECONDS)),
        },
    }
), _export_total)


@callback
def async_register(hass: HomeAssistant) -> None:
    """Register WebSocket commands (idempotent)."""
    websocket_api.async_register_command(hass, ws_get_config)
    websocket_api.async_register_command(hass, ws_set_config)


@websocket_api.websocket_command({vol.Required("type"): f"{DOMAIN}/config/get"})
@websocket_api.async_response
async def ws_get_config(
    hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]
) -> None:
    store = hass.data[DOMAIN]["store"]
    connection.send_result(msg["id"], {**store.data, "is_admin": connection.user.is_admin})


@websocket_api.require_admin
@websocket_api.websocket_command(
    {vol.Required("type"): f"{DOMAIN}/config/set", vol.Required("config"): dict}
)
@websocket_api.async_response
async def ws_set_config(
    hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]
) -> None:
    try:
        cfg = CONFIG_SCHEMA(msg["config"])
    except vol.Invalid as err:
        connection.send_error(msg["id"], "invalid_config", str(err))
        return
    store = hass.data[DOMAIN]["store"]
    saved = await store.async_save(cfg)
    connection.send_result(msg["id"], saved)
