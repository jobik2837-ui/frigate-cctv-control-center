# Changelog

## 0.3.4 – 2026-12-12

- Přehrávač exportu: tlačítko zvuku ve stejném stylu jako u dlaždic (výchozí vypnuto) a indikátor načítání místo černé plochy.

## 0.3.3 – 2026-12-12

- Dialog exportu už neskáče: řádek stavu má pevnou výšku a ověření dostupnosti proběhne až po dokončení klepání na ±.

## 0.3.2 – 2026-12-12

- Přehrávání exportu se spustí hned prvním klepnutím na ▶ (v aplikaci HA zůstávalo černé). Video se ovládá jen tlačítky pod ním; posuvník zůstává.

## 0.3.1 – 2026-12-12

- Přehrávání exportu přímo v kartě: ▶/❚❚, posuvník, čas, rychlost klepnutím 1× → 2× → 4× → 8× → 16× → 1×.
- Panel vyplňuje celou výšku obrazovky (bez bílého pruhu dole).

## 0.3.0 – 2026-12-12

- Exporty mají vlastní záložku (Kamery | Exporty) s kartami: náhled z videa (ffmpeg na serveru, složka `.nahledy`), kamera, datum, čas, délka, velikost, Stáhnout, Smazat.
- Denní lišta: tažení prstem s ukázkou času a okna ±30 min; bez ukazatele kurzoru.
- Dotyk na časové ose a denní liště ovládá jen danou osu (zachycení ukazatele, bez výběru a zvýraznění okolí).
- Nová tlačítka u rychlosti: skok 5 s před předchozí / další událost (osoba, auto), hledá v celých 7 dnech.

## 0.2.0 – 2026-12-12

- Exporty běží na serveru ve frontě a ukládají se do složky `cctv_exporty` v médiích HA (Média → Místní média). Nic se nemaže automaticky, smazat může jen správce.
- Nové tlačítko **⇩ Exporty** v hlavičce: seznam exportů se stavem, velikostí, stažením a smazáním.
- Stažení: v aplikaci HA se soubor otevře v prohlížeči telefonu (stahování uvnitř aplikace ji shazovalo), v prohlížeči na PC se stáhne přímo. Odkaz je podepsaný a platí 5 minut.
- Export přežije zavření panelu; export přerušený restartem HA je označen jako chybný.

## 0.1.3 – 2026-12-12

- Export v aplikaci HA: nová adresa integrace `/api/frigate_cctv/export/…` (podepsaná, 5 min) streamuje MP4 s názvem souboru (Content-Disposition), bez načítání do paměti telefonu. Záložní tlačítko „Otevřít v prohlížeči“.
- Výběr hodiny nahradila denní lišta: noc–den–noc podle východu a západu slunce, pruh nahraných hodin, okno osy. Klepnutí nastaví osu na ±30 min kolem zvoleného času.
- Časová osa ukazuje libovolné hodinové okno (popisky zarovnané na čtvrthodiny).
- Zvuk a maximalizace: jednobarevné SVG ikony, ikona zvuku se mění i při přehrávání záznamu.
- Při načítání videa jen černé pole (bez systémové ikony „play“ v aplikaci).
- Ikona integrace (`brand/`, HA 2026.3+).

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
