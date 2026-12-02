# Storyboard — `project_01` (Clip Pilota Milestone 3)

- **Formato**: `9:16 (1080x1920)` @ `30fps` costanti (`CFR`)
- **Durata Grezza -> Pulita**: `25.70s` (VFR 29.96fps) -> **`20.74s`** (`622 frame`, rimossi 7 silenzi con padding `80ms` + micro-fade audio `15ms`)
- **Sorgente A-roll pulita**: `02_raw_footage/project_01/work/a_roll_clean.mp4`
- **Composizione Remotion**: `VideoComposition`
- **Stile applicato**: Brand Kit calibrato (`03_brand_kit/styleguide.md`, verde neon `#22F02C`, sottotitoli puliti senza box, `spring()`, Safe Zones `250/400/150/60`)
- **Stato Approvazione**: `IN ATTESA DI REVISIONE` *(rispondi `APPROVATO` o `RENDER` per generare `05_exports/project_01_final.mp4`, oppure indica modifiche per ID scena)*

---

## Mappa Scene

### Scena `B1` — Hook Iniziale
- **Timestamp**: `00:00.000` -> `00:03.600` (`3.60s` / `108 frame`)
- **Testo pronunciato**: *"Ci sono cinque gatti, dentro cinque topi"*
- **Camera / A-Roll**: Scala `1.00x` + micro slow-zoom `1.00 -> 1.03`
- **Grafica / Motion Graphics**: [`SceneB1.tsx`](../remotion_studio/src/scenes/SceneB1.tsx) — Dark Info Card *"5 Gatti dentro **5 Topi**"* con pop-in sequenziale di **5 icone Gatto (`Cat`)** su *"cinque gatti"* -> `ArrowRight` -> **5 icone Topo (`Rat`)** su *"cinque topi"*.
- **Sottotitoli**: Attivi (bianco puro senza box, highlight verde neon su `cinque`, `gatti`, `topi`)
- **Transizione / SFX**: Ingresso diretto

---

### Scena `B2` — Il Paradosso
- **Timestamp**: `00:03.600` -> `00:09.000` (`5.40s` / `162 frame`)
- **Testo pronunciato**: *"e se ci vediamo tutti e cinque, i cinque gatti dicono di essere cinque topi"*
- **Camera / A-Roll**: Punch-in morbido `1.07x` (`SPRING_PRESETS.heavy`)
- **Grafica / Motion Graphics**: [`SceneB2.tsx`](../remotion_studio/src/scenes/SceneB2.tsx) — Scena full-screen su **sfondo a quadrati animato** con grafico a barre **`GATTI (5)` ➔ `TOPI (5)`** che sale a ritmo di parlato.
- **Sottotitoli**: Attivi (highlight verde neon su `cinque`, `gatti`, `topi`)
- **Transizione / SFX**: **Green Neon Light Leak** (`10 frame`) all'ingresso (`00:03.600`)

---

### Scena `B3` — Climax / Reazione
- **Timestamp**: `00:09.000` -> `00:11.450` (`2.45s` / `74 frame`)
- **Testo pronunciato**: *"e una cosa assurda è... che cazzo?"*
- **Camera / A-Roll**: Punch-in stretto `1.12x` per enfasi
- **Grafica / Motion Graphics**: [`SceneB3.tsx`](../remotion_studio/src/scenes/SceneB3.tsx) — Badge verde neon pieno `#22F02C` con testo nero bold e icona `AlertTriangle`: *"Cosa assurda"*
- **Sottotitoli**: Attivi (highlight verde neon su `assurda`)
- **Transizione / SFX**: **Whip Pan** orizzontale (`WhipPanTransition`) all'ingresso (`00:09.000`) + bounce ad impatto sul badge.

---

### Scena `B4` — Il Dilemma
- **Timestamp**: `00:11.450` -> `00:16.650` (`5.20s` / `156 frame`)
- **Testo pronunciato**: *"Ci siamo o non ci siamo? Non ci siamo o ci siamo? E se ci siamo, dove stiamo?"*
- **Camera / A-Roll**: Ritorno `1.00x` + micro slow-zoom
- **Grafica / Motion Graphics**: [`SceneB4.tsx`](../remotion_studio/src/scenes/SceneB4.tsx) — Dual Switch animato **`Ci siamo`** / **`Non ci siamo`** che si illumina alternandosi a tempo di parlato + icona `Compass` rotante.
- **Sottotitoli**: Attivi (highlight verde neon su `siamo`)
- **Transizione / SFX**: **Green Neon Light Leak** (`10 frame`) all'ingresso (`00:11.450`)

---

### Scena `B5` — Chiusura & CTA Signature
- **Timestamp**: `00:16.650` -> `00:20.736` (`4.09s` / `123 frame`)
- **Testo pronunciato**: *"Se ce ne dobbiamo andare andiamo, se non ce ne dobbiamo andare, non ce ne andiamo!"*
- **Camera / A-Roll**: Punch-in `1.06x`
- **Grafica / Motion Graphics**: [`SceneB5.tsx`](../remotion_studio/src/scenes/SceneB5.tsx) — Signature CTA Pill verde neon **`Clicca qui`** con cursore `MousePointerClick` animato, tap sul bottone e anello ripple luminoso.
- **Sottotitoli**: Attivi (highlight verde neon su `andiamo`)
- **Transizione / SFX**: Hard cut

---

## Visual QA Automatico (`AGENTS.md` §3.3)
Gli screenshot statici dei frame chiave (`B1`, `B2`, `B3`, `B4`, `B5`) sono salvati in `04_storyboards/qa_project_01/` e verificati prima della richiesta di approvazione.

## Revisione & Approvazione
- Per modificare una singola scena, scrivi ad esempio: *"In B2 sposta la card in alto e rimuovi i sottotitoli"* oppure *"In B5 cambia 'Clicca qui' in 'Scopri di più'"*.
- Per aprire l'anteprima interattiva nel browser: `npm run studio` dentro `AI_Video_Editor/remotion_studio/`.
- Per avviare il rendering finale in `05_exports/project_01_final.mp4`, rispondi **`APPROVATO`** oppure **`RENDER`**.
