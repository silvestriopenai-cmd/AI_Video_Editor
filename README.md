# AI Video Editor

Workspace completo per editing video automatizzato, motion graphics e pipeline 3D/AI con **FFmpeg**, **Whisper**, **Remotion (React/TypeScript)**, **Blender 5.3+** e **Antigravity Skills** (`.agents/`).

## Struttura del Repository

```text
VideoEditor/
├── .agents/                        # Skill Antigravity per Blender, Audio, Higgsfield, ecc.
├── skills-lock.json
└── AI_Video_Editor/
    ├── 01_references/              # Video/immagini di riferimento (media ignorati da git)
    ├── 02_raw_footage/             # Footage grezzi divisi per progetto (media ignorati da git)
    ├── 03_brand_kit/               # Styleguide, regole di editing e skill locali
    ├── 04_storyboards/             # Storyboard markdown e template
    ├── 05_exports/                 # Render MP4 finali (media ignorati da git)
    ├── docs/                       # PRD e documentazione tecnica delle pipeline
    ├── pipeline/                   # Pipeline Python (Blender blockout, MAGI, post-prod, UI)
    ├── projects/                   # Configurazioni progetto (project.json, shotlist.json)
    ├── remotion_studio/            # Studio Remotion (React + TypeScript)
    ├── scripts/                    # Script utility (autocut, transcribe, cinema_grade, render)
    ├── .env.example                # Template variabili d'ambiente
    ├── AGENTS.md                   # Regole operative del workspace
    ├── CLAUDE.md                   # Istruzioni contesto AI
    └── requirements.txt            # Dipendenze Python
```

## Prerequisiti

- **Node.js** 18+ e **npm**
- **Python** 3.10+
- **FFmpeg** installato e disponibile nel `PATH`
- **Blender 5.3+** (per la pipeline 3D/blockout)

## Setup dopo `git clone`

1. **Configura le variabili d'ambiente:**
   ```bash
   cd AI_Video_Editor
   cp .env.example .env
   ```
   Modifica `.env` con il percorso locale di `blender.exe` e le eventuali API key.

2. **Installa le dipendenze Python:**
   ```bash
   pip install -r requirements.txt
   ```

3. **Installa le dipendenze di Remotion Studio:**
   ```bash
   cd remotion_studio
   npm install
   ```

## Comandi Principali

- **Avvia Remotion Studio (anteprima interattiva):**
  ```bash
  cd AI_Video_Editor/remotion_studio
  npm run studio
  ```
- **Typecheck Remotion:**
  ```bash
  npm run typecheck
  ```
- **Render video finale:**
  ```bash
  npm run render
  ```

> **Nota sui file media:** I file video/audio pesanti (`.mp4`, `.mov`, `.wav`, `.blend`, frame estratti e `node_modules`) sono esclusi tramite `.gitignore` per mantenere il repository leggero e sotto i limiti di GitHub. La struttura delle cartelle viene preservata automaticamente.
