# Storyboard — <project_name>

- **Formato**: `9:16 (1080x1920)` @ `30fps`
- **Durata Stimata**: `00:00.00`
- **Sorgente A-roll pulita**: `02_raw_footage/<project_name>/work/a_roll_clean.mp4`
- **Composizione Remotion**: `<ProjectName>Composition`
- **Stato Approvazione**: `IN ATTESA DI REVISIONE` *(scrivi `APPROVATO` o `RENDER` per avviare l'export finale)*

---

## Mappa Scene

### Scena `B1` — Hook Iniziale
- **Timestamp**: `00:00.000` -> `00:03.200` (`3.20s` / `96 frame`)
- **Testo pronunciato**: *"..."*
- **Inquadratura / Asset**: A-roll `scale 1.0 -> 1.05`
- **Grafica / Motion Graphics**: Componente `remotion_studio/src/scenes/SceneB1.tsx` — Titolo hook in alto nella safe-area
- **Sottotitoli**: Attivi (stile standard Brand Kit)
- **Audio / SFX**: `whoosh_soft.wav` a `00:00.000` (`-12 dB`)

---

### Scena `B2` — ...
- **Timestamp**: `00:03.200` -> `00:07.500` (`4.30s` / `129 frame`)
- **Testo pronunciato**: *"..."*
- **Inquadratura / Asset**: B-roll / A-roll punch-in `1.07x`
- **Grafica / Motion Graphics**: Componente `remotion_studio/src/scenes/SceneB2.tsx` — ...
- **Sottotitoli**: Attivi
- **Audio / SFX**: ...

---

## Istruzioni per la Revisione (RF-11)
1. Apri l'anteprima interattiva in Remotion Studio (`npm run studio` in `remotion_studio/`).
2. Indica eventuali modifiche citando l'ID scena (es. *"In B2 sposta la card in basso e rimuovi i sottotitoli"*).
3. Quando sei soddisfatto, rispondi **`APPROVATO`** oppure **`RENDER`** per generare `05_exports/<project_name>_final.mp4`.
