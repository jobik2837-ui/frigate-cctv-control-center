"""Persistent panel configuration (survives integration updates)."""

from __future__ import annotations

from typing import Any

from homeassistant.core import HomeAssistant
from homeassistant.helpers.storage import Store

from .const import (
    DEFAULT_POST_SECONDS,
    DEFAULT_PRE_SECONDS,
    STORAGE_KEY,
    STORAGE_VERSION,
)

DEFAULT_CONFIG: dict[str, Any] = {
    # Ordered list of grid slots; each slot is a Frigate camera name or None.
    "slots": [],
    # Display names keyed by Frigate camera name.
    "names": {},
    "export": {"pre": DEFAULT_PRE_SECONDS, "post": DEFAULT_POST_SECONDS},
}


class PanelStore:
    """Thin wrapper around HA Store with defaults."""

    def __init__(self, hass: HomeAssistant) -> None:
        self._store: Store[dict[str, Any]] = Store(hass, STORAGE_VERSION, STORAGE_KEY)
        self.data: dict[str, Any] = {}

    async def async_load(self) -> dict[str, Any]:
        stored = await self._store.async_load() or {}
        self.data = {**DEFAULT_CONFIG, **stored}
        return self.data

    async def async_save(self, data: dict[str, Any]) -> dict[str, Any]:
        self.data = {**DEFAULT_CONFIG, **data}
        await self._store.async_save(self.data)
        return self.data
