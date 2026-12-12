# Architektura

## Rozhodnutí v kostce

Frigate CCTV Control Center je **vlastní integrace Home Assistantu, která registruje panel v bočním menu**. Panel je webová komponenta (TypeScript + Lit) a všechna data i video bere přes Home Assistant a jeho integraci Frigate. Vlastní server, další port ani další heslo nejsou potřeba.

```
Telefon (aplikace HA) / prohlížeč
        │  přihlášení uživatele HA (WebSocket + podepsané URL)
        ▼
Home Assistant 2026.12  ──  integrace frigate_cctv (tato)
        │                     • registruje panel /cctv
        │                     • ukládá konfiguraci panelu (.storage)
        │                     • WS: frigate_cctv/config/get|set
        ▼
integrace Frigate 5.16 (proxy)  ──  Frigate API (port 8971, s přihlášením)
        ▼
Frigate 0.18.x  ──  go2rtc restream  ──  RTSP kamery (jen LAN)
```

## Proč takto

| Požadavek | Řešení |
|---|---|
| Bez tokenu Frigate ve frontendu | Panel mluví jen s HA. Přihlášení k Frigate drží integrace Frigate na serveru. |
| Funguje v aplikaci HA na Androidu | Panel je nativní součást HA frontendu (stejné okno, stejné přihlášení, safe-area). |
| Jednoduché nasazení a aktualizace | Veřejný GitHub repozitář s `hacs.json`, instalace a aktualizace přes Marketplace. |
| Konfigurace přežije aktualizaci | Ukládá se v `/config/.storage/frigate_cctv`, ne v souborech integrace. |
| RTSP mimo LAN | RTSP zůstává mezi Frigate a kamerami. Ven jde jen MSE/HLS přes HA. |

Zamítnuté varianty: samostatný kontejner na TrueNAS (vlastní přihlašování, uložené heslo Frigate, další port), Lovelace karta (nevhodná pro celou obrazovku a vlastní navigaci), úprava `configuration.yaml` (`panel_custom`) – integrace přes Marketplace nevyžaduje ruční editaci YAML.

## Datové toky

| Funkce | Volání (vše přes HA) |
|---|---|
| Seznam kamer | `hass.states` (entity `camera.*` platformy frigate) + WS `frigate/ptz/info` |
| Živý obraz | WS `auth/sign_path` → WebSocket `/api/frigate/<inst>/mse/api/ws?src=<cam>[_sub]` (go2rtc MSE, HEVC). Mřížka = `_sub`, maximalizace = main. Záložní režim: snímek `/api/camera_proxy/<entity>` každou 1 s, pokud prohlížeč neumí HEVC. |
| Dostupnost dnů a hodin | WS `frigate/recordings/summary` (hodiny v UTC → přepočet na Europe/Prague). |
| Časová osa hodiny | WS `frigate/recordings/get` (segmenty ~10 s: začátek, konec, `motion`, `objects`) + `frigate/reviews/get` (alerts/detections). |
| Přehrávání | HLS `/api/frigate/<inst>/vod/<cam>/start/<s>/end/<e>/master.m3u8` přes hls.js (fMP4/HEVC). VOD vynechává mezery → čas videa se mapuje na skutečný čas podle seznamu segmentů. |
| Export | `GET /api/frigate/<inst>/recording/<cam>/start/<s>/end/<e>` (MP4 bez překódování). Stažení přes `fetch` s průběhem → Blob → `<a download>`. Předem kontrola pokrytí záznamem. |
| PTZ | služba `frigate.ptz` (`move` + směr při stisku, `stop` při puštění). |
| Konfigurace panelu | WS `frigate_cctv/config/get` (každý přihlášený) a `frigate_cctv/config/set` (jen admin). |

## Čas a časové zóny

Interně UNIX sekundy (UTC). Zobrazení a dělení na dny/hodiny podle časové zóny HA (`hass.config.time_zone`, Europe/Prague) pomocí `Intl.DateTimeFormat`. Den s přechodem času má 23 nebo 25 hodin; hodina „02“ se v říjnu objeví dvakrát a v březnu chybí – výběr hodin pracuje s reálnými intervaly, ne s čísly 0–23.

## Struktura repozitáře

```
custom_components/frigate_cctv/   integrace (Python): panel, úložiště, WS API, config flow
  frontend/frigate-cctv-panel.js  sestavený panel (commitovaný kvůli Marketplace)
frontend/                         zdroj panelu (TypeScript, Lit, hls.js, Vite)
  src/api/        přístup k HA/Frigate (jediné místo s voláními)
  src/time/       čistá časová logika (testovaná)
  src/components/ UI komponenty
  src/demo/       demo režim (falešné kamery, jasně označené)
  test/           vitest + Playwright
docs/             dokumentace
hacs.json, CHANGELOG.md
```

## Bezpečnost

- Žádné tajné údaje v repozitáři. Kódy kamer zůstávají v proměnných prostředí aplikace Frigate na TrueNAS.
- Podepsané URL mají platnost 30–60 s a podepisují i parametry dotazu.
- Změnu konfigurace panelu smí jen admin (kontrola v Pythonu, ne jen v UI).
- Vstupy (název kamery, časový rozsah) se validují proti seznamu kamer a maximální délce exportu (60 min).
- Exportované soubory se nikam neukládají na server. Vznikají jen ve stahujícím zařízení.

## Výkon

- 6 živých streamů v mřížce = sub streamy (768×432 HEVC). Hlavní stream jen u maximalizované kamery.
- Streamy se zastaví při skrytí stránky (`visibilitychange`) a obnoví po návratu. Při chybě se kamera znovu připojí s rostoucím odstupem (1 → 30 s) a ostatní kamery tím nejsou dotčené.
- Časová osa se kreslí do jednoho `<canvas>`.
- Data osy se načítají jen pro vybranou kameru a hodinu, souhrn dní se ukládá do mezipaměti.
