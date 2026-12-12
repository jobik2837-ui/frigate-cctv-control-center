# Uživatelská příručka

## Hlavní obrazovka

Shora: mřížka kamer → přepínač **ŽIVĚ / ZÁZNAM** → časová osa → hodiny 00–23 → posledních 7 dní (dnešek vpravo).

- **Klepnutí na kameru** ji vybere (modrý rámeček). Vybraná kamera je cílem přehrávání, exportu i PTZ.
- **⤢ nebo dvojklepnutí** kameru zvětší, **⤡ / ← Zpět / Esc** vrátí mřížku.
- Stav kamery je vpravo nahoře: ● Živě, ◌ Připojuji…, ⚠ Obnovuji…, ⚠ Offline, ▶ čas záznamu, ░ Bez záznamu, ◌ Snímky (prohlížeč neumí video kamery, ukazují se obnovované snímky).

## Režim ŽIVĚ

Všechny kamery ukazují živý obraz, panel přehrávání je skrytý. Tlačítko **✥ OVLÁDÁNÍ** (aktivní u kamer s otáčením) otevře ovladač **▲ ◀ ▶ ▼**: podržte = kamera se otáčí, pusťte = zastaví se.

**Zvuk**: na vybrané kameře vlevo dole 🔇 / 🔊. Platí i pro přehrávání záznamu.

## Režim ZÁZNAM

Vybraná kamera přehrává záznam, ostatní zůstávají živě.

- **Časová osa** ukazuje jednu hodinu: modrý pruh = záznam, šrafování = mezera, fialové sloupce = pohyb, růžový kruh = osoba, tyrkysový čtverec = auto, modrá čára = vybraný čas. Tažením prstem nebo myší vyberete čas, video se přesune po puštění.
- **Velký čas** (např. 14:32:15) je tlačítko: klepněte a napište čas (14:32, 14:32:15 nebo 143215), Enter.
- Tlačítka: **|◀** předchozí úsek záznamu, **−10 / −1 / +1 / +10** sekundy, **▶ / ❚❚** přehrát a pauza, **▶|** další úsek.
- Rychlost **0,5× 1× 2× 4×**. Krajní tlačítka v téže řadě skočí 5 s před předchozí / další událost (osoba, auto).
- **Denní lišta**: tmavá = noc, světlá = den (podle slunce), modrý proužek dole = nahrané hodiny, modrý rámeček = co je právě na ose. Klepnutím nebo tažením po liště se osa nastaví na hodinu kolem zvoleného místa (půl hodiny před a po).
- **Dny**: barevné mají záznam, šedé ne.

### Přepnutí kamery při vyšetřování

Při přepnutí na jinou kameru zůstává stejný čas. Když tam záznam není, objeví se „Kamera nemá v 14:32:15 záznam, nejbližší 14:35:02“ a tlačítko **Přejít**. Panel nikdy sám neskočí na jiný čas.

## Export

V režimu ZÁZNAM nastavte čas a klepněte **⇩ Export**. Výchozí úsek je 2 minuty před a 5 minut po označeném čase, tlačítky ho změníte (max. 60 min). Panel ověří, že v úseku je záznam, a **Exportovat do složky** zařadí export do fronty na serveru. Hotový soubor (MP4 bez překódování, název `Kamera_RRRR-MM-DD_HH-MM-SS.mp4`) se uloží do složky `cctv_exporty` (Média → Místní média) a nikdy se nemaže automaticky.

Všechny exporty najdete v záložce **Exporty** v hlavičce (karty s náhledem). Klepnutím na ▶ v náhledu se export přehraje přímo v kartě; tlačítko rychlosti každým klepnutím zdvojnásobí rychlost (1× → 2× → 4× → 8× → 16× → 1×). **⇩ Stáhnout**: v aplikaci Home Assistant se soubor otevře v prohlížeči telefonu a odtud se stáhne; v prohlížeči na PC se stáhne rovnou. **Smazat** může jen správce.

## Klávesy (PC)

Mezerník přehrát/pauza · ←/→ ±1 s · Shift+←/→ ±10 s · PageUp/PageDown úseky · 1–6 kamera · F zvětšit · Esc zpět · L živě · R záznam.
