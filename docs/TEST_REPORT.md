# Testovací zpráva – 0.1.0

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
| Panel ve skutečném HA (PC) | | N | doplní se po nasazení |
| Android – aplikace HA | | N | vyžaduje telefon |
| Android – Chrome, tablet | | N | vyžaduje zařízení |
| Firefox | | N | HEVC podpora závisí na zařízení |
| Stabilita | restart Frigate, výpadek sítě, dlouhý provoz | N | doplní se po nasazení |
