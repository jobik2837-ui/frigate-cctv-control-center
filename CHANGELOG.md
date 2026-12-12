# Changelog

## 0.1.2 – 2026-12-12

Úpravy podle prvního použití na telefonu.

- Zvuk: tlačítko 🔇/🔊 na vybrané kameře, platí pro živý obraz i záznam.
- Panel přehrávání (osa, hodiny, dny) se zobrazuje jen v režimu ZÁZNAM.
- Nové tlačítko ✥ OVLÁDÁNÍ vedle ŽIVĚ / ZÁZNAM otevírá otáčení kamery; aktivní jen v režimu ŽIVĚ a u kamer s PTZ.
- Export v aplikaci Home Assistant: místo načtení celého videa do paměti (dlouhé exporty shazovaly aplikaci) se stahování předá správci stahování v telefonu přes krátkodobě podepsaný odkaz (5 min).

## 0.1.1 – 2026-12-12

Opravy z testu se skutečnými kamerami.

- Po přepnutí do ZÁZNAM se mohl čas skočit na 01:00:00 (závod mezi načtením hodiny a přehrávačem).
- Prohlížeč bez podpory H.265 (např. Edge bez rozšíření HEVC) teď ukáže jasnou hlášku místo prázdného přehrávače a nezkouší načítat donekonečna.

## 0.1.0 – 2026-12-12

První verze.

- Integrace `frigate_cctv`: panel CCTV v bočním menu HA, trvalá konfigurace v `.storage`, WS API `frigate_cctv/config/get|set` (ukládání jen pro admina, validace).
- Mřížka 6 kamer (desktop 3×2, telefon 2×3, telefon na šířku video vlevo / ovládání vpravo), výběr, maximalizace.
- Živý obraz přes go2rtc MSE (náhledový stream v mřížce, hlavní po maximalizaci), automatické obnovení spojení, pauza při skrytí stránky, záložní snímky.
- ŽIVĚ / ZÁZNAM, časová osa hodiny (záznam, mezery, pohyb, osoby, auta), 24 hodin, 7 dní (české zkratky), správně přes přechod letního času.
- Přehrávání HLS (hls.js), ±1 s, ±10 s, úseky, rychlosti 0,5–4×, přímé zadání času, zachování času při přepnutí kamery s upozorněním a nabídkou nejbližšího záznamu.
- Export MP4 bez překódování (−2/+5 min, upravitelné, max. 60 min), ověření pokrytí, průběh, stažení.
- PTZ (podržení = pohyb) pro kamery s ONVIF ve Frigate.
- Demo režim (`?demo`) se zřetelně označenými fiktivními kamerami.
