# Instalace, aktualizace, záloha a odinstalace

## 1. Příprava Frigate

Panel potřebuje ve Frigate streamy go2rtc. Příklad pro jednu kameru (heslo přes proměnnou prostředí, nikdy přímo v souboru):

```yaml
go2rtc:
  streams:
    front_door:
      - "rtsp://admin:{FRIGATE_CAM_FRONT_DOOR_KOD}@<ip>:554/h264/ch1/main/av_stream"
    front_door_sub:
      - "rtsp://admin:{FRIGATE_CAM_FRONT_DOOR_KOD}@<ip>:554/h264/ch1/sub/av_stream"
cameras:
  front_door:
    ffmpeg:
      inputs:
        - path: rtsp://127.0.0.1:8554/front_door
          input_args: preset-rtsp-restream
          roles: [record]
        - path: rtsp://127.0.0.1:8554/front_door_sub
          input_args: preset-rtsp-restream
          roles: [detect]
    detect:
      enabled: true
    live:
      streams: { Sub: front_door_sub, Main: front_door }
    onvif:            # jen u kamer s PTZ
      host: <ip>
      port: 80
      user: admin
      password: "{FRIGATE_CAM_FRONT_DOOR_KOD}"
```

Před úpravou si zálohujte `config.yaml`. Po uložení Frigate restartujte a ověřte, že všechny kamery nahrávají.

## 2. Instalace panelu

1. Home Assistant → **Nastavení → Marketplace** → menu ⋮ → **Vlastní repozitáře**.
2. Adresa `https://github.com/jobik2837-ui/frigate-cctv-control-center`, typ **Integrace** → Přidat.
3. Najděte „Frigate CCTV Control Center“ → **Stáhnout**.
4. Restartujte Home Assistant.
5. **Nastavení → Zařízení a služby → Přidat integraci → Frigate CCTV Control Center** → Odeslat.
6. V bočním menu je položka **CCTV** (`/cctv`). V aplikaci HA na telefonu se zobrazí po obnovení.

## 3. Aktualizace

Marketplace ukáže novou verzi → **Aktualizovat** → restart HA. Konfigurace panelu (výběr a pořadí kamer, názvy) je uložená v `/config/.storage/frigate_cctv` a aktualizace ji nemění. Pokud telefon ukazuje starou verzi, zavřete a znovu otevřete aplikaci HA (URL modulu obsahuje číslo verze, takže stačí jedno obnovení).

## 4. Záloha a obnova konfigurace

- Konfigurace je součástí běžné zálohy Home Assistantu (`.storage`).
- Ruční záloha: zkopírujte `/config/.storage/frigate_cctv`.
- Obnova: vraťte soubor a restartujte HA.

## 5. Návrat k předchozí verzi

Marketplace → Frigate CCTV Control Center → ⋮ → **Znovu stáhnout** → vyberte starší verzi → restart HA.

## 6. Odinstalace

1. Nastavení → Zařízení a služby → Frigate CCTV Control Center → ⋮ → **Odstranit** (panel zmizí).
2. Marketplace → Frigate CCTV Control Center → ⋮ → **Odebrat**.
3. Restart HA. Volitelně smazat `/config/.storage/frigate_cctv`.

Úpravy Frigate (go2rtc, detekce, onvif) panel nevyžaduje vracet, fungují i bez něj.

## 7. Vývoj

```
cd frontend
npm install
npm run dev        # demo na http://127.0.0.1:5173/?demo
npm test           # jednotkové testy (vitest)
npm run e2e        # Playwright testy demo režimu (Microsoft Edge)
npm run build      # sestaví custom_components/frigate_cctv/frontend/frigate-cctv-panel.js
```

Při vydání zvyšte verzi v `custom_components/frigate_cctv/manifest.json` a `frontend/package.json`, sestavte, zapište CHANGELOG a vytvořte GitHub release se stejným tagem.
