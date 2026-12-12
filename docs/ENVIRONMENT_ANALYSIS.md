# Analýza prostředí (veřejná verze)

Úplná analýza konkrétní instalace (adresy, názvy kamer, porty) je uložená mimo tento veřejný repozitář. Tady jsou jen obecná zjištění, na kterých stojí návrh.

## Ověřené předpoklady

| Oblast | Zjištění |
|---|---|
| Frigate | 0.18.x jako aplikace v TrueNAS SCALE. Číslo 1.3.x je verze balíčku aplikace v katalogu TrueNAS, ne verze Frigate. Vystavený je jen port 8971 (UI a API s přihlášením). |
| Home Assistant | 2026.12, časová zóna Europe/Prague. HACS nahradil vestavěný Marketplace (vyžaduje `hacs.json`). |
| Integrace Frigate pro HA | 5.16.x. Funguje jako ověřená proxy a nabízí WS příkazy `frigate/recordings/get`, `frigate/recordings/summary`, `frigate/reviews/get`, `frigate/events/*`, `frigate/ptz/info` a HTTP cesty `vod`, `recording` (MP4), `mse`, `webrtc`, `go2rtc`. |
| Souhrn záznamů | `frigate/recordings/summary` vrací hodiny v **UTC**, parametr `timezone` končí chybou. Panel proto přepočítává na místní čas sám. |
| Segmenty | `frigate/recordings/get` vrací ~10s segmenty s `motion`, `objects`, `motion_heatmap`. |
| Export | `/api/frigate/<inst>/recording/<cam>/start/<s>/end/<e>` vrací MP4 bez překódování (20 s záznamu ≈ 3,5 MB za ~2 s). API `POST /api/export` integrace neproxuje. |
| Živý obraz | Vyžaduje `go2rtc` streamy ve Frigate. MSE přes `/api/frigate/<inst>/mse/api/ws?src=…` s podepsanou URL (`auth/sign_path` musí podepsat i parametry dotazu). |
| Kodeky | Kamery EZVIZ H7c/H8c posílají H.265 (HEVC) v hlavním i náhledovém streamu, audio AAC. Prohlížeč musí umět HEVC v MSE (Chrome/WebView na Androidu s HW dekodérem, Chrome/Edge na Windows). Jinak panel přejde na obnovované snímky. |
| ONVIF / PTZ | EZVIZ H7c i H8c hlásí ONVIF službu PTZ. Přes Frigate (`onvif` v konfiguraci kamery) fungují příkazy pan/tilt a stop. Zoom ani presety kamery nenabízí. Pohyb je kontinuální, ovládání musí posílat `stop`. U H7c otáčí jen druhý kanál (otočný objektiv). |
| Souběh s aplikací EZVIZ | Aplikace ovládá PTZ přes cloud, ONVIF lokálně. Konfiguraci si nemění, platí poslední příkaz. |

## Úpravy Frigate potřebné pro plnou funkci

1. `go2rtc.streams` pro každou kameru (`<cam>` a `<cam>_sub`) a kamery čtoucí z restreamu `rtsp://127.0.0.1:8554/<cam>` (méně spojení na kameru).
2. `detect.enabled: true`, jinak nevznikají události osob a aut, jen pohyb.
3. `onvif` u kamer s PTZ (heslo přes proměnnou prostředí `{FRIGATE_…}`).

## Design skills a agenti

- `.claude/skills/frontend-design` a `.claude/skills/webapp-testing` (Anthropic, licence v adresářích).
- Agenti v `.claude/agents/` (architekt, UI/UX, frontend, Frigate, PTZ/ONVIF, QA, bezpečnost).
