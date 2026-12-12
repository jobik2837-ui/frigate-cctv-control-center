# Řešení problémů

| Příznak | Příčina | Co udělat |
|---|---|---|
| V menu není CCTV | Integrace není přidaná nebo HA nebyl restartován | Nastavení → Zařízení a služby → Přidat integraci → Frigate CCTV Control Center; restart HA. |
| Panel ukazuje starou verzi | Mezipaměť aplikace | Zavřete a znovu otevřete aplikaci HA, v prohlížeči Ctrl+F5. |
| „Nenašel jsem žádné kamery“ | Integrace Frigate neběží nebo nemá entity `camera.*` | Zkontrolujte integraci Frigate v HA. |
| Dlaždice stále „◌ Připojuji…“ / „⚠ Obnovuji…“ | Ve Frigate chybí stream go2rtc s názvem kamery, kamera je offline nebo Frigate restartuje | Frigate → Nastavení → go2rtc streams; ověřte `http://<frigate>/api/go2rtc/streams`. Panel se sám znovu připojuje (1 s až 30 s). |
| Stav „◌ Snímky“ | Prohlížeč neumí kodek kamery (typicky H.265 ve Firefoxu nebo bez HW dekodéru) | Použijte Chrome/Edge nebo aplikaci HA, případně nastavte kameru na H.264. |
| Na ose nejsou osoby/auta | Detekce objektů je ve Frigate vypnutá | Zapněte `detect.enabled` (panel to na ose napíše). |
| Hodina je šedá, i když záznam existuje | Souhrn se načítá jednou za minutu | Přepněte kameru nebo počkejte minutu. |
| Export „V tomto rozsahu není žádný záznam“ | Úsek spadá do mezery | Posuňte čas na osu s modrým pruhem. |
| Export selže | Frigate nebo HA nedostupné, výpadek sítě | Zkuste znovu; nic se neuloží jako hotové, dokud se nestáhne celý soubor. |
| PTZ „Kamera nepřijala příkaz“ | Chybí `onvif` ve Frigate, kamera v režimu soukromí nebo ji právě ovládá aplikace EZVIZ | Zkontrolujte `onvif` u kamery, zkuste znovu. |
| Video se po návratu do aplikace nehýbe | Telefon uspal spojení | Panel se obnoví sám do několika sekund; jinak stáhněte stránku dolů. |

## Diagnostika

- Chrome na PC: F12 → Console (panel nevypisuje tokeny).
- Aplikace HA na Androidu: Nastavení → Companion app → Troubleshooting → zapnout ladění WebView, pak `chrome://inspect` na PC.
- Logy HA: Nastavení → Systém → Protokoly, filtr `frigate_cctv` a `frigate`.
