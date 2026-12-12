# Design systém – kamerový panel (Frigate CCTV Control Center)

Verze 1, 12. 12. 2026. Primárně Android telefon v aplikaci Home Assistant (WebView, 412×915 CSS px na výšku), sekundárně desktop Chrome. Panel je vlastní panel HA s vlastní tenkou horní lištou.

Pracovní název vizuálního jazyka: **Velín**. Grafitový pult, na kterém svítí jen signály. Obraz z kamer je jediná „světlá“ plocha; UI kolem něj je tiché a barvu používá jen jako informaci.

## 1. Principy

1. **Obraz je hlavní.** Video leží na čisté černé `#000`, UI na grafitu. Okraj mezi obrazem a ovládáním je vždy zřetelný.
2. **Barva = signál, nikdy dekorace.** Každá barva má jednu roli (tabulka 2.1). Žádné přechody, stíny ani barevné plochy „pro náladu“.
3. **Čas je nástroj.** Jediný výrazný prvek je časová osa s velkým údajem HH:MM:SS. Na ni jde „odvaha“ návrhu; vše ostatní je střídmé.
4. **Stav se nesděluje jen barvou.** Vždy i ikona, tvar nebo text (●, ▶, ⚠, šrafování).
5. **Jeden palec.** Na telefonu je vše podstatné ovladatelné jednou rukou bez horizontálního posunu stránky.
6. **Klid.** Animace jen jako odpověď na akci (otevření panelu, potvrzení). Nic nebliká samo; „Připojuji…“ má jen textový stav, ne točící se kolečko přes obraz.

Čím se liší od generického dashboardu: žádné karty se stínem, žádné KPI dlaždice, žádné velké zaoblení. Inspirace VMS (Milestone, Genetec, Avigilon) je v hustotě a v synchronním přehrávání všech kamer podle jedné osy, ne v jejich vzhledu.

## 2. Tokeny

### 2.1 Barvy a role

| Token | Hex | Role |
|---|---|---|
| `--cc-bg` | `#13171C` | pozadí panelu (studený grafit, ne „tónovaná černá“) |
| `--cc-surface` | `#1B2027` | plochy ovládání, stopa osy, buňky hodin a dní |
| `--cc-surface-2` | `#252B34` | tlačítka, aktivní plocha (hover) |
| `--cc-line` | `#3A424D` | hranice, oddělovače, tiky osy |
| `--cc-video` | `#000000` | pozadí videa a letterbox |
| `--cc-text` | `#E8ECF1` | hlavní text (15,9 : 1 na `--cc-bg`) |
| `--cc-text-2` | `#A9B2BE` | vedlejší text (8,6 : 1) |
| `--cc-text-3` | `#8A94A1` | popisky osy, nápovědy (5,3 : 1 na `--cc-surface`) |
| `--cc-disabled` | `#5C6570` | neaktivní text a ikony (záměrně pod AA – neaktivní prvky) |
| `--cc-disabled-bg` | `#171B21` | výplň neaktivních buněk |
| `--cc-live` | `#34C77B` | ŽIVĚ: tečka stavu, aktivní segment přepínače |
| `--cc-rec` | `#F0A03C` | ZÁZNAM: režim přehrávání, stavový štítek při přehrávání |
| `--cc-select` | `#7CC4FF` | aktivní výběr: vybraná kamera, hodina, den, kurzor osy |
| `--cc-on-select` | `#0B1A26` | text na `--cc-select` |
| `--cc-avail` | `#3A7299` | dostupný záznam (pruh na ose, ukazatel pokrytí hodiny) |
| `--cc-avail-bg` | `#1C2E3D` | podklad úseku se záznamem v pásmu pohybu |
| `--cc-gap` | `#2A3038` | šrafování mezer bez záznamu (45°, 4 px) |
| `--cc-motion` | `#B48CFF` | pohyb – sloupce intenzity |
| `--cc-person` | `#FF7A90` | událost osoba (kruh) |
| `--cc-car` | `#5FD4D0` | událost auto (čtverec) |
| `--cc-offline` | `#FF5A4F` | kamera offline, chyba exportu |
| `--cc-pending` | `#A9B2BE` | připojuji / probíhá (neutrální, ne barva signálu) |
| `--cc-focus` | `#FFFFFF` | focus ring (odlišný od výběru) |
| `--cc-demo` | `#FFD23F` | DEMO: šrafovaný pruh žlutá/grafit, nikdy jinde |

Poznámky: všechny signální barvy mají na `--cc-bg` kontrast ≥ 5 : 1 (offline 5,6; motion 6,8; rec 8,4; live 8,1). Grafické prvky (pruh záznamu `#3A7299`) ≥ 3 : 1. Text na signální ploše je vždy tmavý `--cc-on-select`.

### 2.2 Typografie

Pouze systémová písma. Jedna rodina, hierarchie velikostí a řezem, ne dalším fontem. Žádný monospace – čas řeší `tabular-nums`.

| Token | Hodnota | Použití |
|---|---|---|
| `--cc-font` | `system-ui, -apple-system, "Segoe UI", Roboto, "Noto Sans", sans-serif` | vše |
| `--cc-fs-xs` | 12px / 16px | popisky osy, štítky na dlaždici |
| `--cc-fs-s` | 14px / 20px | tlačítka, buňky hodin a dní |
| `--cc-fs-m` | 16px / 22px | text, vstupy (16 px brání zoomu při focusu v Androidu) |
| `--cc-fs-l` | 20px / 26px | nadpisy panelů (export, konfigurace) |
| `--cc-fs-time` | 28px / 32px (desktop 32px) | údaj HH:MM:SS, řez 600 |

Čas a čísla: `font-variant-numeric: tabular-nums`. Formát přes `Intl.DateTimeFormat('cs-CZ', { timeZone: 'Europe/Prague', hourCycle: 'h23' })`. Velká písmena jen u přepínače ŽIVĚ / ZÁZNAM (zadání) a štítku DEMO; jinak věty („Export“, „Přejít“).

### 2.3 Mezery, rozměry, rádiusy

```css
:root {
  color-scheme: dark;
  /* barvy – viz tabulka 2.1 */
  --cc-bg: #13171C; --cc-surface: #1B2027; --cc-surface-2: #252B34;
  --cc-line: #3A424D; --cc-video: #000000;
  --cc-text: #E8ECF1; --cc-text-2: #A9B2BE; --cc-text-3: #8A94A1;
  --cc-disabled: #5C6570; --cc-disabled-bg: #171B21;
  --cc-live: #34C77B; --cc-rec: #F0A03C;
  --cc-select: #7CC4FF; --cc-on-select: #0B1A26;
  --cc-avail: #3A7299; --cc-avail-bg: #1C2E3D; --cc-gap: #2A3038;
  --cc-motion: #B48CFF; --cc-person: #FF7A90; --cc-car: #5FD4D0;
  --cc-offline: #FF5A4F; --cc-pending: #A9B2BE;
  --cc-focus: #FFFFFF; --cc-demo: #FFD23F;

  /* typografie */
  --cc-font: system-ui, -apple-system, "Segoe UI", Roboto, "Noto Sans", sans-serif;
  --cc-fs-xs: 12px; --cc-fs-s: 14px; --cc-fs-m: 16px; --cc-fs-l: 20px; --cc-fs-time: 28px;
  --cc-fw-regular: 400; --cc-fw-strong: 600;

  /* mezery (krok 4 px, plus 2 px pro spáry mřížky) */
  --cc-space-0: 2px; --cc-space-1: 4px; --cc-space-2: 8px; --cc-space-3: 12px;
  --cc-space-4: 16px; --cc-space-5: 24px; --cc-space-6: 32px;

  /* rádiusy – hierarchie, ne jedno číslo na všem */
  --cc-radius-1: 2px;  /* dlaždice, štítky, buňky hodin */
  --cc-radius-2: 3px;  /* tlačítka, přepínač, vstupy */
  --cc-radius-3: 4px;  /* panely: export, konfigurace */

  /* rozměry */
  --cc-touch: 44px;            /* minimální dotykový cíl */
  --cc-bar-h: 44px;            /* horní lišta */
  --cc-switch-h: 48px;         /* ŽIVĚ / ZÁZNAM */
  --cc-track-h: 64px;          /* stopa osy (desktop 72px) */
  --cc-axis-label-h: 16px;     /* řádek popisků pod osou */
  --cc-grid-gap: 2px;          /* spára mezi dlaždicemi */
  --cc-focus-ring: 0 0 0 2px var(--cc-focus), 0 0 0 4px #000;
  --cc-safe-t: env(safe-area-inset-top, 0px);
  --cc-safe-r: env(safe-area-inset-right, 0px);
  --cc-safe-b: env(safe-area-inset-bottom, 0px);
  --cc-safe-l: env(safe-area-inset-left, 0px);
}
```

## 3. Wireframy

Měřítko přibližně 1 znak ≈ 7 px. `[ ]` = tlačítko, `▓` = dostupný záznam, `░` = mezera bez záznamu, `▁▃▆` = pohyb, `●` osoba, `■` auto, `│` kurzor.

### 3.1 Telefon na výšku 412 px – ZÁZNAM

```
┌──────────────────────────────────────────────────────────┐ safe-top
│[≡] Kamery                                   [⚙ Kamery]   │ 44
├────────────────────────────┬─────────────────────────────┤
│ Kamera 1      ▶ 14:32:15    │ Kamera 2  ▶ 14:32:15  │
│                            │                             │ 115
│        (video 16:9)        │        (video 16:9)         │ (205×115)
├────────────────────────────┼─────────────────────────────┤
│┏Kamera 3━━━━━━━━━━━━━━━━━━━┓│ Kamera 4  ▶ 14:32:15  │
│┃ ⚠ Bez záznamu v 14:32:15 ┃│                             │ 115
│┃ nejbližší 14:35:02 [Přejít]│                             │
│┗━━━━━━━━━━━━━━━━━━[⤢]━━━━━┛│                             │ ┏┓ = vybraná
├────────────────────────────┼─────────────────────────────┤
│ Kamera 5          ▶ 14:32:15    │ Kamera 6      ● Offline      │ 115
└────────────────────────────┴─────────────────────────────┘
│ ┌──────── ŽIVĚ ────────┬━━━━━━━ ZÁZNAM ━━━━━━━┓          │ 48
├──────────────────────────────────────────────────────────┤
│ Kamera 3  St 10. 12.        14:32:15       [⇩ Export]     │ 44
│ ● ■    ●                      ▼                          │ ┐
│ ▁▃▆▃▁  ░░░░░░  ▁▁▃▁▁▁▆▆▃▁     │▁▁▁▃▁▁▁▁░░░░▁▁▃▁▁▁▁▁       │ │ 64
│ ▓▓▓▓▓▓ ░░░░░░ ▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓│▓▓▓▓▓▓▓▓░░░░▓▓▓▓▓▓▓▓       │ ┘
│ 14:00     :15          :30          :45            15:00 │ 16
│[|◀][−10 s][−1 s][  ▶  ][+1 s][+10 s][▶|]                 │ 48
│[0,5×][ 1× ][ 2× ][ 4× ]              [Zadat čas]         │ 44
├──────────────────────────────────────────────────────────┤
│ 00 01 02 03 04 05 06 07 08 09 10 11                      │ 44 (33×44)
│ 12 13[14]15 16 17 18 19 20 21 22 23                      │ 44
├──────────────────────────────────────────────────────────┤
│[ Čt ][ Pá ][ So ][ Ne ][ Po ][ Út ][▐St▌]                │ 48 (56×48)
│  4.    5.   6.    7.    8.    9.   10. dnes              │
└──────────────────────────────────────────────────────────┘ safe-bottom
```

Celkem cca 890 px + safe area: celé ovládání se vejde na jednu obrazovku telefonu; svislý scroll je povolen, horizontální nikdy. Řádek dní se posouvá: dnešek vždy vpravo, vlevo den před 6 dny (zde dny bez záznamu Ne 6., Po 7. jsou šedé). Hodiny 15–23 dnešního dne jsou budoucí → šedé.

### 3.2 Telefon na výšku 412 px – ŽIVĚ

```
┌──────────────────────────────────────────────────────────┐
│[≡] Kamery                                   [⚙ Kamery]   │
├────────────────────────────┬─────────────────────────────┤
│ Kamera 1         ● Živě     │ Kamera 2  ● Živě      │
│ …                          │ …                           │
│ Kamera 5             ● Živě     │ Kamera 6    ◌ Připojuji…     │
└────────────────────────────┴─────────────────────────────┘
│ ┏━━━━━━━ ŽIVĚ ━━━━━━━━┓┌──────── ZÁZNAM ───────┐         │
├──────────────────────────────────────────────────────────┤
│ Kamera 3   živý obraz                    [⇩ Export]       │ ← šedé
│ (osa, hodiny a dny: --cc-disabled, bez dat, bez kurzoru) │
│ Přepněte na ZÁZNAM pro procházení historie.              │
└──────────────────────────────────────────────────────────┘
```

V ŽIVĚ zůstávají (3)–(5) na svém místě (stabilní rozložení, nic neposkočí), mají `aria-disabled="true"` a 40% neprůhlednost dat. Tap na šedou hodinu/den/osu přepne do ZÁZNAM na daný čas (zkratka, ne past).

### 3.3 Telefon na šířku 915×412

```
┌─safe-l──────────────────────────────┬──────────────────────────────────┐
│[≡] Kamery                           │ ┏━ ŽIVĚ ━┓┌─ ZÁZNAM ─┐  [⚙]      │ 44
├──────────────┬──────────────┬───────┤ Kamera 3       14:32:15 [⇩]      │
│ Kamera 1      │ Kamera 1 ot.  │       │ ●  ■   ▼                         │
├──────────────┼──────────────┤       │ ▁▃▆▃ ░░░ ▁▃│▁▁▁▃▁░░▁▁             │
│┏Kamera 3━━━━━┓│ Kamera 3 ot.  │       │ ▓▓▓▓ ░░░ ▓▓│▓▓▓▓▓░░▓▓             │
│┗━━━━━━━━━━━━┛│              │       │[|◀][−10][−1][▶][+1][+10][▶|]     │
├──────────────┼──────────────┤       │[0,5×][1×][2×][4×]  [Zadat čas]   │
│ Kamera 5          │ Kamera 6      │       │ 00 … 11 / 12 … 23  (12×2)        │
└──────────────┴──────────────┴───────┤ Čt Pá So Ne Po Út [St]           │
  levý sloupec: mřížka 2×3, 436 px    └─ pravý panel ~430 px, scroll ────┘
```

Levá část: mřížka 2×3 (dlaždice 218×122). Pravá část: ovládání ve stejném pořadí (2)–(5), svisle posuvné samo o sobě (`overscroll-behavior: contain`). Maximalizovaná kamera na šířku: video vyplní levou část (654×368) a v pravém panelu je nad ovládáním PTZ kříž.

### 3.4 Desktop 1440 px (panel 1184 px vedle postranního menu HA)

```
┌──────────────────────────────────────────────────────────────────────────────┐
│ Kamery                                                            [⚙ Kamery] │
├─────────────────────────┬─────────────────────────┬──────────────────────────┤
│ Kamera 1                 │ Kamera 2          │ Kamera 3                  │
│     (381×214)           │                         │                          │
├─────────────────────────┼─────────────────────────┼──────────────────────────┤
│ Kamera 4          │ Kamera 5                     │ Kamera 6                  │
└─────────────────────────┴─────────────────────────┴──────────────────────────┘
│ ┏━━━━ ŽIVĚ ━━━━┓┌──── ZÁZNAM ────┐   (přepínač 360 px, vlevo)                 │
│ Kamera 3  St 10. 12.   14:32:15   [|◀][−10 s][−1 s][▶][+1 s][+10 s][▶|]        │
│                                  [0,5×][1×][2×][4×] [Zadat čas] [⇩ Export]   │
│ ●   ■        ●                     ▼                                          │
│ ▁▃▆▃▁▁ ░░░░░░░ ▁▁▃▁▁▆▆▃▁▁▁▁▁▁▁▁▁▁▁▁│▁▁▃▁▁▁▁▁░░░░░▁▁▃▁▁▁▁▁▁▁▁▁▁▁▁▁▁▁▁   (72)   │
│ ▓▓▓▓▓▓ ░░░░░░░ ▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓│▓▓▓▓▓▓▓▓░░░░░▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓          │
│ 14:00   :05   :10   :15   :20   :25   :30   :35   :40   :45   :50   :55 15:00│
│ 00 01 02 03 04 05 06 07 08 09 10 11 12 13[14]15 16 17 18 19 20 21 22 23 (24×1)│
│ [Čt 4.][Pá 5.][So 6.][Ne 7.][Po 8.][Út 9.][St 10. dnes]                       │
└──────────────────────────────────────────────────────────────────────────────┘
```

Při panelu ≥ 1400 px (sbalené menu HA) se mřížka omezí na výšku 50 % okna a vycentruje, aby ovládání zůstalo bez scrollu nad ohybem.

### 3.5 Maximalizovaná kamera (telefon na výšku)

```
┌──────────────────────────────────────────────────────────┐
│[← Zpět] Kamera 4                ▶ Záznam 14:32:15  │ 44
├──────────────────────────────────────────────────────────┤
│                   (video 412×232, 16:9)                  │
├──────────────────────────────────────────────────────────┤
│ ┏━━━━━━━ ŽIVĚ ━━━━━━━┓┌──────── ZÁZNAM ───────┐          │
│ … osa, přehrávač, hodiny, dny jako v 3.1 …               │
│                 ┌──────┐                                 │
│         PTZ     │  ▲   │   (jen v ŽIVĚ, jen 4 kamery)    │
│          ┌──────┼──────┼──────┐                          │
│          │  ◀   │  ✛   │  ▶   │  tlačítka 56×56          │
│          └──────┼──────┼──────┘                          │
│                 │  ▼   │   Podržte pro otáčení           │
│                 └──────┘                                 │
└──────────────────────────────────────────────────────────┘
```

V ŽIVĚ je PTZ kříž hned pod přepínačem (osa je šedá a nepotřebná). V ZÁZNAM je PTZ skrytý a místo něj text „Otáčení je dostupné v režimu ŽIVĚ.“ Kamery bez PTZ (Kamera 1, Kamera 3) kříž nemají vůbec. Návrat: [← Zpět], systémové gesto zpět Androidu, Esc, dvojklik na video.

### 3.6 Export (spodní panel na telefonu, dialog 420 px vpravo na desktopu)

```
┌──────────────────────────────────────────────────────────┐
│ Export záznamu – Kamera 3                        [✕]      │
│ Začátek   [ 14:30:15 ]  [−1 min][−10 s][+10 s][+1 min]   │
│ Konec     [ 14:37:15 ]  [−1 min][−10 s][+10 s][+1 min]   │
│ Délka 7 min 0 s, odhad ≈ 75 MB. Mezera 14:32–14:35 bude  │
│ ve videu vynechána.                                      │
│ [        Připravit export        ]                       │
│ ── průběh ──  ▓▓▓▓▓▓▓▓▓▓░░░░░░░░░░  48 %  Stahuji…       │
│ ── hotovo ──  ✓ Hotovo, 74 MB   [⇩ Stáhnout MP4]         │
│ ── chyba  ──  ⚠ V tomto rozsahu není žádný záznam.       │
│               Posuňte začátek na 14:35:02. [Zkusit znovu]│
└──────────────────────────────────────────────────────────┘
```

Výchozí rozsah: kurzor −2 min až +5 min. Maximum 60 min (ARCHITECTURE.md); při překročení inline chyba u pole „Konec“. Panel má `overscroll-behavior: contain`, zavření [✕], Esc nebo tap mimo (jen když neprobíhá stahování; jinak dotaz „Zrušit stahování?“).

### 3.7 Konfigurace kamer

```
┌──────────────────────────────────────────────────────────┐
│[← Zpět] Kamery v panelu                    5 / 6 vybráno │
│ [☑] 1  Kamera 1          [Kamera 1        ] ● Záznamy [▲][▼]│
│ [☑] 2  Kamera 2   [Kamera 2 ] ● Záznamy [▲][▼]│
│ [☑] 3  Kamera 3          [Kamera 3        ] ● Záznamy [▲][▼]│
│ [☐] –  camera_6         [Kamera 6        ] ● Offline       │
│ …                                                        │
│ [Zrušit]                            [Uložit pořadí]      │
└──────────────────────────────────────────────────────────┘
```

Na telefonu je každá kamera dvouřádková (zaškrtnutí + název nahoře, pole názvu a šipky pořadí dole), aby cíle měly 44 px. Pořadí šipkami (tažení jen jako doplněk). Max 6 vybraných; sedmou nelze zaškrtnout a vedle je vysvětlení. Při odchodu s neuloženými změnami dotaz.

### 3.8 DEMO režim

Pod horní lištou pruh 32 px: levý okraj 8 px šrafy `--cc-demo`/`--cc-bg` 45°, text „DEMO: ukázková data, nejde o skutečné kamery“ a [Ukončit demo]. Každá dlaždice má v levém dolním rohu štítek `DEMO` (černý text na `--cc-demo`). Pruh nelze skrýt.

## 4. Komponenty a stavy

**Dlaždice kamery** (16:9, `--cc-radius-1`, video na `#000`, spára 2 px). Název vlevo nahoře a stavový štítek vpravo nahoře na podložce `rgba(0,0,0,.72)`, 12 px, výška 20 px. Stavy:

| Stav | Štítek | Obraz |
|---|---|---|
| Připojuji | `◌ Připojuji…` `--cc-pending` | poslední snímek nebo černá, bez animace |
| Živě | `● Živě` `--cc-live` | živý stream |
| Záznam | `▶ 14:32:15` `--cc-rec` (pauza `❚❚`) | přehrávání |
| Offline | `⚠ Offline` `--cc-offline` | černá, uprostřed „Kamera neodpovídá. Poslední obraz 14:02.“ |
| Bez záznamu v tomto čase | `░ Bez záznamu` `--cc-text-2` | šrafování `--cc-gap` + upozornění s [Přejít] |
| Vybraná | 2 px vnitřní obrys `--cc-select` + tlačítko [⤢] 44×44 vpravo dole | – |

**Přepínač ŽIVĚ / ZÁZNAM**: segment 2 polí, výška 48, telefon na celou šířku, desktop 360 px. Aktivní ŽIVĚ = výplň `--cc-live`, text `--cc-on-select`; aktivní ZÁZNAM = výplň `--cc-rec`. Neaktivní pole = `--cc-surface` s obrysem `--cc-line`. Text 16 px, řez 600. Ikona ● / ▶ před textem.

**Časová osa vybrané hodiny** (šířka obsahu, telefon 396 px ≈ 9 s/px, desktop ~1150 px ≈ 3 s/px). Vrstvy shora dolů:

| Vrstva | Výška tel./desktop | Obsah |
|---|---|---|
| Události | 14 / 16 px | osoba = kruh ⌀8 `--cc-person`, auto = čtverec 8 `--cc-car`; blízké sloučené do jedné značky s číslem |
| Pohyb | 36 / 40 px | sloupec na segment ~10 s, výška ∝ intenzita, `--cc-motion`; podklad `--cc-avail-bg` tam, kde je záznam |
| Záznam | 8 / 10 px | plný pruh `--cc-avail`; mezera = šrafa `--cc-gap` přes celou výšku stopy |
| Popisky | 16 px | tik à 5 min (1 px `--cc-line`), popisky :00 :15 :30 :45 (desktop à 5 min) |

Celkem 64 + 16 px (desktop 72 + 16). Kurzor: čára 2 px `--cc-select` přes celou stopu, nahoře trojúhelník 12 px; neviditelný chytací cíl 44 px. Nad osou údaj HH:MM:SS (`--cc-fs-time`) s názvem kamery a datem. Prázdná hodina: celá stopa šrafovaná, text „V této hodině není záznam. [Další úsek]“. Při detekci vypnuté (dnes stav Frigate) vrstva událostí ukazuje „Detekce osob a aut je vypnutá“ místo prázdna.

**Tlačítka posunu a přehrávače** (řádek 7 × 56×48 na telefonu): [|◀] předchozí úsek, [−10 s], [−1 s], [▶/❚❚] (zvýrazněné obrysem `--cc-rec`), [+1 s], [+10 s], [▶|] další úsek. „Úsek“ = souvislý blok záznamu; na začátku/konci dne neaktivní. Rychlost: segment 0,5× 1× 2× 4×, aktivní = `--cc-select`. [Zadat čas] otevře pole `HH:MM:SS` (`inputmode="numeric"`, vzor „14:32:15…“), Enter = skok, chyba inline („Čas 25:10 neexistuje, zadejte 00:00:00–23:59:59.“).

**Hodiny 00–23** (radiogroup): telefon 12×2 buňky 33×44 bez mezer, desktop 24×1 buňky ≥ 46×44. Stavy: dostupná = `--cc-surface`, text `--cc-text`, dole pruh 3 px `--cc-avail` v délce pokrytí; bez záznamu = `--cc-disabled-bg`, text `--cc-disabled`, nelze vybrat; vybraná = výplň `--cc-select`, text `--cc-on-select`; aktuální hodina dnes = tečka 4 px vpravo nahoře; budoucí = jako bez záznamu. Šířka 33 px je jediná vědomá výjimka z 44 px (viz 6).

**Dny** (radiogroup, 7 buněk 56×48): dvouřádkově zkratka + datum („St“ / „10.“), dnešek vpravo s popiskem „dnes“. Stavy shodné s hodinami (dostupný / šedý / vybraný). Dny mimo retenci 7 dní neexistují.

**Export**: tlačítko [⇩ Export] v hlavičce osy; v ŽIVĚ neaktivní. Stavy panelu: úprava → probíhá (pruh průběhu, %, [Zrušit]) → hotovo ([Stáhnout MP4]) / chyba (příčina + další krok + [Zkusit znovu]). Tlačítko „Připravit export“ zůstává aktivní až do spuštění.

**PTZ kříž**: 4 tlačítka 56×56, střed bez funkce (ikona ✛ jako legenda). Stavy: klid (`--cc-surface-2`), stisknuto/pohyb (`--cc-select`, text `--cc-on-select`), odesílá se (obrys `--cc-pending`), nedostupné („PTZ není nastaveno ve Frigate“, celý kříž `--cc-disabled`), chyba („Kamera nepřijala příkaz.“ inline pod křížem). Bez zoomu.

**Upozornění** (na dlaždici a v řádku pod osou, `role="status"`): ikona ⚠, text „Kamera 3 nemá v 14:32:15 záznam, nejbližší 14:35:02“ a [Přejít] (44 px). Pokud nejbližší neexistuje: „Kamera 3 nemá v tomto dni žádný záznam.“ Bez křížku zavírání; zmizí, když čas záznam má.

**Horní lišta** (44 + safe-top): [≡] otevře menu HA (jen úzký displej), název „Kamery“, vpravo [⚙ Kamery]. V maximalizaci [← Zpět] a stav kamery.

## 5. Interakce

| Akce | Telefon | Desktop |
|---|---|---|
| Vybrat kameru (osa ukáže její data) | tap na dlaždici | klik |
| Maximalizovat / zpět | dvojtap nebo [⤢]; zpět [← Zpět] / gesto zpět | dvojklik, Enter/F; Esc |
| Posun času | tažení po ose (kurzor jde za prstem, video se načte po puštění; během tažení se ukazuje jen čas) | tažení, klik = skok |
| Jemný posun | ±1 s, ±10 s, úseky | totéž + klávesy |
| PTZ | podržet = pohyb, puštění / `pointercancel` / opuštění tlačítka = stop; krátký tap = krátký krok | podržet myš nebo šipku |

Přehrávání: v ZÁZNAM přehrává záznam jen vybraná kamera, ostatní dlaždice zůstávají živě (rozhodnutí architekta podle zadání, šetří dekódování v telefonu). Při přepnutí kamery se drží stejný čas.

Klávesy (jen když je focus v panelu a ne ve vstupu; vynechány zkratky HA `e`, `c`, `a`, `m`):

| Klávesa | Akce |
|---|---|
| Mezerník | přehrát / pauza |
| ← / → | −1 s / +1 s |
| Shift + ← / → | −10 s / +10 s |
| PageUp / PageDown | předchozí / další úsek |
| [ / ] | předchozí / další hodina |
| 1–6 | vybrat kameru |
| Enter nebo F / Esc | maximalizovat / zpět |
| L / R | ŽIVĚ / ZÁZNAM |
| G | zadat čas |
| X | export |
| šipky na PTZ kříži | podržení = pohyb |

`touch-action: manipulation` na ovládání (bez zpoždění tapu); na videu dvojtap zachycen panelem, zoom stránky uživatelem zůstává povolen (žádné `user-scalable=no`). Při tažení osy `user-select: none`.

## 6. Přístupnost

- **Kontrast** podle 2.1: text ≥ 4,5 : 1, grafika a hranice stavů ≥ 3 : 1. Neaktivní prvky jsou výjimkou WCAG, ale navíc nesou `aria-disabled`.
- **Focus**: `:focus-visible` = bílý 2 px kruh s černým okrajem 2 px (`--cc-focus-ring`), čitelný na videu i na grafitu; odlišný od modrého výběru. Lepkavá lišta nesmí focus zakrýt (`scroll-margin-top`).
- **Dotykové cíle** ≥ 44×44 px. Výjimka: buňky hodin na telefonu 33×44 (12 sloupců na 396 px); splňuje WCAG 2.5.8 (24 px), bez mezer mezi buňkami, a každou hodinu lze zvolit i šipkami/[ ] a z osy. Nikdy horizontální scroll stránky (`overflow-x: clip` na kořeni, `min-width: 0` u flex potomků, dlouhé názvy kamer `text-overflow: ellipsis`).
- **Safe area**: lišta `padding-top: var(--cc-safe-t)`, obsah `padding-inline: max(8px, safe-l/r)`, spodek `var(--cc-safe-b)`; na šířku výřez kamery vlevo/vpravo.
- **Sémantika**: přepínač = `role="radiogroup"` (nebo `tablist`); osa = `role="slider"` s `aria-valuetext` („14:32:15, záznam, pohyb“); hodiny a dny = `radiogroup` s popisy („14 hodin, záznam 52 minut“); dlaždice = `<button>` s názvem a stavem; ikonová tlačítka mají `aria-label` („Posunout o 10 sekund zpět“, „Otočit vlevo, podržte“). Ikony `aria-hidden="true"`.
- **Hlášení**: upozornění, průběh a výsledek exportu, offline kamery přes `aria-live="polite"`; průběh exportu `<progress>`.
- **Barva není jediný nosič**: ● / ▶ / ⚠ / ◌, kruh vs. čtverec u událostí, šrafa u mezer, text u stavů.
- **prefers-reduced-motion**: žádné přechody panelů (okamžité zobrazení), plynulé posouvání vypnuto. Výchozí přechody jen `opacity`/`transform` do 120 ms, nikdy `transition: all`.
- **Gesta mají alternativu**: dvojtap → [⤢]; tažení osy → tlačítka a klávesy; podržení PTZ → krátký tap a klávesy.
- `color-scheme: dark`, `<meta name="theme-color" content="#13171C">` (pokud panel řídí), nativní `<select>` s explicitní barvou.

## 7. Kontrola proti web-design-guidelines

Zkontrolováno proti `.claude/skills/web-design-guidelines/references/command.md`:

- ✓ ikonová tlačítka s `aria-label`, sémantické `<button>`, ovládání médií z klávesnice, `aria-live` pro asynchronní stavy
- ✓ viditelný `:focus-visible`, lepkavé prvky nezakrývají focus
- ✓ formuláře: popisky, `inputmode`, chyby inline u pole, odesílací tlačítko aktivní do startu požadavku, varování před odchodem s neuloženými změnami (konfigurace, běžící export)
- ✓ animace: reduced motion, jen `transform`/`opacity`, žádné `transition: all`, žádná samovolná smyčka
- ✓ typografie: `…`, české uvozovky „ “, `tabular-nums`, nezlomitelné mezery („10&nbsp;s“, „75&nbsp;MB“)
- ✓ obsah: zkracování dlouhých názvů, prázdné stavy (prázdná hodina, bez detekce, offline)
- ✓ dotyk: `touch-action: manipulation`, `overscroll-behavior: contain` v panelech, alternativy ke gestům, bez `autoFocus` na mobilu
- ✓ safe area a žádný horizontální scroll; layout přes grid/flex
- ✓ tmavý režim: `color-scheme`, `theme-color`
- ✓ locale: `Intl.DateTimeFormat` v Europe/Prague, identifikátory kamer `translate="no"`
- ✓ stav v URL
- Odchylka: pravidlo „Title Case“ je pro angličtinu; česky platí velké jen první písmeno. Destruktivní akce v panelu nejsou (export nic nemaže).
