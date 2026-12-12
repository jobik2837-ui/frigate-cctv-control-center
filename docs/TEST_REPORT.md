# Testovací zpráva – 0.2.0

Stavy: **A** = automaticky otestováno · **R** = ručně otestováno · **N** = neověřeno (důvod).

| Oblast | Test | Stav | Poznámka |
|---|---|---|---|
| Časová logika | půlnoc, letní/zimní čas (23/25 h), 7 dní, parsování času, mapování VOD přes mezery, export −2/+5, přes půlnoc, omezení na „teď“, prázdný rozsah | A | vitest, 8 testů |
| Demo – rozložení | 6 dlaždic, DEMO označení, bez horizontálního scrollu na 360, 412, 915×412, 768, 1440 px | A | Playwright (Edge) |
| Demo – režimy | ŽIVĚ deaktivuje navigaci a export, ZÁZNAM aktivuje; 7 dní, dnešek vpravo; 23–25 hodin | A | Playwright |
| Demo – ovládání | ±10 s, ±1 s přesně | A | Playwright |
| Demo – synchronizace | přepnutí kamery drží čas a upozorní na chybějící záznam | A | Playwright |
| Demo – export | výchozí −2/+5 min, žádné „Hotovo“ před dokončením, stažení souboru | A | Playwright |
| Demo – zadání času | neplatný čas hlásí chybu | A | Playwright |
| Frigate API přes HA | recordings/get, summary (UTC), reviews, ptz/info | A | skript proti skutečnému HA |
| Živý obraz MSE přes HA proxy | podepsaná URL, HEVC init + data | A | skript (websocket) proti skutečnému HA |
| Export MP4 přes HA proxy | 20 s klip, video/mp4 | A | skript proti skutečnému HA |
| PTZ | vlevo/vpravo + stop na H8c a otočném H7c, ověřeno snímky | R | |
| Panel ve skutečném HA – Chrome (Windows), 1440×900 a 412×915 | panel se načte, 6× živý obraz MSE (HEVC), ZÁZNAM přehrává (2560 px), hodiny a dny podle skutečných záznamů, přepnutí kamery drží čas, export 3 min MP4 (2,8 MB za 1,7 s, platný MP4), žádné chyby v konzoli | A | Playwright skript proti skutečnému HA (mimo repozitář, používá token) |
| Panel ve skutečném HA – Edge (Windows) bez rozšíření HEVC | živě se ukazují obnovované snímky, export funguje, přehrávání ukáže hlášku o H.265 | A | |
| PTZ z panelu | kamery se pohnuly | R | ověřil uživatel |
| Zvuk (0.1.2) | po 🔊 se dekóduje audio v živém obrazu i záznamu | A | Chrome proti skutečnému HA |
| Export v aplikaci HA (0.1.2) | podepsaný odkaz, stáhne platné MP4 | A | simulace aplikace v Chrome; ve skutečné aplikaci zatím N |
| Exportní fronta na serveru (0.2.0) | zařazení, průběh, uložení, stažení, seznam | A (demo) | na skutečném HA ověřím po instalaci |
| Export 7 min v aplikaci HA (0.1.1–0.1.3) | aplikace spadla | R | uživatel; důvod: celé video v paměti, opraveno v 0.1.2 |
| Android – aplikace HA | | N | vyžaduje telefon |
| Android – Chrome, tablet | | N | vyžaduje zařízení |
| Firefox | | N | HEVC podpora závisí na zařízení |
| Stabilita | restart Frigate, výpadek sítě, dlouhý provoz | N | doplní se po nasazení |
