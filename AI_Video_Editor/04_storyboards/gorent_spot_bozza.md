# Beat Sheet & Storyboard — `gorent_spot_bozza`

- **Modalità**: Commercial Ads (Bozza / Prototipo Visivo a Costo Zero)
- **Brand**: **Gorent** (Agenzia di Autonoleggio)
- **Formato**: `9:16 (1080x1920)` @ `30fps` costanti (`660 frame`, durata totale `22.0s`)
- **Composizione Remotion**: `GorentSpotBozza` (`remotion_studio/src/scenes/gorent/GorentComposition.tsx`)
- **Stato Approvazione**: `IN ATTESA DI REVISIONE` *(nessun render MP4 finale avviato)*

---

## Mappa Blocchi (5 Scene Modulari)

### 1. `GorentHook` — Hook Visivo & Pattern Interrupt (`0.0s – 3.0s` | `90 frame`)
- **Componente**: [`GorentHook.tsx`](../remotion_studio/src/scenes/gorent/GorentHook.tsx)
- **Inquadratura prevista (Placeholder)**: `DRONE SHOT 01` — Ripresa aerea dall'alto di un'auto moderna su strada panoramica costiera al tramonto (luce calda, senso di libertà).
- **Testo in overlay**: *"La tua vacanza inizia qui..."* (bold, centrato nelle Safe Zones).
- **Audio / SFX previsti**: Whoosh profondo in ingresso + musica upbeat leggera in fade-in.

---

### 2. `GorentProblem` — Agitazione del Problema / Attrito (`3.0s – 7.5s` | `135 frame`)
- **Componente**: [`GorentProblem.tsx`](../remotion_studio/src/scenes/gorent/GorentProblem.tsx)
- **Visual / UI**: 3 micro-card rapide da `1.5s` ciascuna che evocano lo stress del noleggio classico:
  1. `Attesa al banco` (`Clock`)
  2. `Clausole in piccolo` (`FileWarning`)
  3. `Costi nascosti` (`Receipt`)
- **Testo in overlay**: *"...non in fila al banco del noleggio."*
- **Sottotitolo rapido**: *"Zero code. Zero sorprese."*
- **Psicologia**: Contrasto immediato tra desiderio (libertà) e dolore (burocrazia).

---

### 3. `GorentSolution` — Soluzione & Fluidità Cognitiva (`7.5s – 14.0s` | `195 frame`)
- **Componente**: [`GorentSolution.tsx`](../remotion_studio/src/scenes/gorent/GorentSolution.tsx)
- **Inquadratura prevista (Placeholder)**: `DRONE SHOT 02` — Ripresa dall'alto che stringe sull'auto in movimento fluido.
- **UI Animation (3 Step `lucide-react`)**:
  1. `1. Scegli l'auto` (`Car`)
  2. `2. Prezzo trasparente` (`ShieldCheck`)
  3. `3. Ritiro immediato` (`KeyRound`)
- **Testo in overlay**: *"Con Gorent ritiri le chiavi e parti in 2 minuti."*

---

### 4. `GorentProof` — Prova & Rassicurazione / Riduzione del Rischio (`14.0s – 18.5s` | `135 frame`)
- **Componente**: [`GorentProof.tsx`](../remotion_studio/src/scenes/gorent/GorentProof.tsx)
- **Inquadratura prevista (Placeholder)**: `DYNAMIC SHOT 03` — Inquadratura dinamica sull'auto pronta alla partenza.
- **Badge animati (`spring()`)**:
  - `Flotta sempre nuova` (`Sparkles`)
  - `Assistenza locale h24` (`Headphones`)
  - `Nessun costo nascosto` (`BadgeCheck`)
- **Psicologia**: Rimuove le 3 obiezioni principali prima della CTA.

---

### 5. `GorentCTA` — CTA / End Frame (`18.5s – 22.0s` | `105 frame`)
- **Componente**: [`GorentCTA.tsx`](../remotion_studio/src/scenes/gorent/GorentCTA.tsx)
- **Inquadratura prevista (Placeholder)**: `DRONE SHOT 04` — Ripresa aerea finale che si allontana dall'auto in movimento con leggero blur di sfondo.
- **Grafica Remotion**:
  - Logo / Nome **`GORENT`**
  - Bottone animato **`Prenota ora senza stress`** con cursore `MousePointerClick` + anello ripple
  - Spazio contatto / link (`gorent.it • @gorent_official`)

---

## Visual QA Screenshots (`04_storyboards/gorent_qa/`)
- `01_hook.png` (frame `45`)
- `02_problem.png` (frame `155`)
- `03_solution.png` (frame `330`)
- `04_proof.png` (frame `495`)
- `05_cta.png` (frame `615`)
