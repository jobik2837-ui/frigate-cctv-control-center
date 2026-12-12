# Konfigurace

## V panelu (tlačítko ⚙ Kamery)

| Volba | Popis |
|---|---|
| Pozice 1–6 | Která kamera z Frigate je na které pozici mřížky. Prázdné pozice se vynechají. Bez nastavení se použije prvních 6 kamer podle názvu. |
| Názvy | Zobrazovaný název kamery (max. 40 znaků). Prázdné = název entity v HA. |

Ukládat může jen správce HA. Ostatní uživatelé konfiguraci vidí, ale nemění.

Konfigurace je v `/config/.storage/frigate_cctv`:

```json
{ "slots": ["front_door", "garden", null], "names": { "front_door": "Vjezd" }, "export": { "pre": 120, "post": 300 } }
```

`export.pre` a `export.post` jsou výchozí sekundy před a po označeném čase (−2 / +5 min). Součet nesmí přesáhnout 3600 s.

## Co panel bere z Frigate

| Funkce | Potřebuje ve Frigate |
|---|---|
| Živý obraz v mřížce | stream go2rtc `<kamera>_sub` (jinak se použije `<kamera>`) |
| Živý obraz po maximalizaci | stream go2rtc `<kamera>` |
| Záznamy, osa, hodiny, dny | `record.enabled` |
| Pohyb na ose | detekce pohybu (výchozí) |
| Osoby a auta na ose | `detect.enabled: true` a review položky |
| PTZ | `onvif` u kamery a podpora `pt` |


## Síť a bezpečnost

- Panel komunikuje jen s Home Assistantem. Do Frigate jde přes integraci Frigate, žádné nové porty se neotevírají.
- RTSP adresy kamer zůstávají jen v konfiguraci Frigate, hesla v proměnných prostředí.
- Panel vidí každý přihlášený uživatel HA (stejně jako kamery z integrace Frigate).
