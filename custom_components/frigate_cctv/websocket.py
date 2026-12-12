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
    websocket_api.async_register_command(hass, ws_export_start)
    websocket_api.async_register_command(hass, ws_export_list)
    websocket_api.async_register_command(hass, ws_export_delete)
    websocket_api.async_register_command(hass, ws_export_thumb)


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


_CAM = vol.All(str, vol.Match(r"^[A-Za-z0-9_\-]{1,64}$"))


@websocket_api.websocket_command(
    {
        vol.Required("type"): f"{DOMAIN}/export/start",
        vol.Required("camera"): _CAM,
        vol.Required("start"): vol.All(int, vol.Range(min=0)),
        vol.Required("end"): vol.All(int, vol.Range(min=0)),
        vol.Required("file"): vol.All(str, vol.Length(min=1, max=120)),
        vol.Optional("title", default=""): vol.All(str, vol.Length(max=MAX_NAME_LEN)),
    }
)
@websocket_api.async_response
async def ws_export_start(
    hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]
) -> None:
    if not 0 < msg["end"] - msg["start"] <= MAX_EXPORT_SECONDS:
        connection.send_error(msg["id"], "invalid_range", "Export must be 1 s to 60 min")
        return
    mgr = hass.data[DOMAIN]["exports"]
    job = mgr.enqueue(msg["camera"], msg["title"], msg["start"], msg["end"], msg["file"],
                      connection.user.id, connection.refresh_token_id)
    connection.send_result(msg["id"], job.public())


@websocket_api.websocket_command({vol.Required("type"): f"{DOMAIN}/export/list"})
@websocket_api.async_response
async def ws_export_list(
    hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]
) -> None:
    connection.send_result(msg["id"], hass.data[DOMAIN]["exports"].list())


@websocket_api.require_admin
@websocket_api.websocket_command(
    {vol.Required("type"): f"{DOMAIN}/export/delete", vol.Required("export_id"): str}
)
@websocket_api.async_response
async def ws_export_delete(
    hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]
) -> None:
    ok = await hass.data[DOMAIN]["exports"].delete(msg["export_id"])
    if ok:
        connection.send_result(msg["id"], {"deleted": msg["export_id"]})
    else:
        connection.send_error(msg["id"], "not_deletable", "Export not found or still running")


@websocket_api.websocket_command(
    {vol.Required("type"): f"{DOMAIN}/export/thumb", vol.Required("export_id"): str}
)
@websocket_api.async_response
async def ws_export_thumb(
    hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]
) -> None:
    data = await hass.data[DOMAIN]["exports"].thumbnail(msg["export_id"])
    connection.send_result(msg["id"], {"jpeg": data})
