# Frigate CCTV Control Center

Kamerový panel pro Home Assistant nad [Frigate](https://frigate.video): šest kamer v mřížce, živý obraz, přehrávání záznamů s časovou osou (osa → hodiny → dny), synchronizace času mezi kamerami, export MP4 a ovládání PTZ. Navrženo hlavně pro aplikaci Home Assistant na Androidu, funguje i v prohlížeči na PC.

A camera panel for Home Assistant built on the Frigate integration: 6-camera grid, live view (go2rtc MSE), recorded playback with an hour timeline, MP4 export and PTZ. Czech UI.

## Požadavky

- Home Assistant 2026.11 nebo novější (Marketplace)
- Integrace Frigate pro HA 5.16+ a Frigate 0.18+
- Ve Frigate nastavené `go2rtc` streamy (`<kamera>` a volitelně `<kamera>_sub`), viz [docs/CONFIGURATION.md](docs/CONFIGURATION.md)
- Prohlížeč s podporou H.265 v MSE, pokud kamery posílají HEVC (Chrome/WebView na Androidu, Chrome/Edge na Windows)

## Instalace

Viz [docs/INSTALLATION.md](docs/INSTALLATION.md). Krátce: Nastavení → Marketplace → Vlastní repozitáře → přidat tento repozitář (typ Integrace) → stáhnout → restart HA → Nastavení → Zařízení a služby → Přidat integraci „Frigate CCTV Control Center“. V bočním menu se objeví **CCTV**.

## Demo

`cd frontend && npm install && npm run dev`, pak otevřít `http://127.0.0.1:5173/?demo`. Demo používá zřetelně označené fiktivní kamery.

## Dokumentace

[Architektura](docs/ARCHITECTURE.md) · [Konfigurace](docs/CONFIGURATION.md) · [Uživatelská příručka](docs/USER_GUIDE.md) · [Řešení problémů](docs/TROUBLESHOOTING.md) · [Testy](docs/TEST_REPORT.md) · [Změny](CHANGELOG.md)

## Licence

MIT
