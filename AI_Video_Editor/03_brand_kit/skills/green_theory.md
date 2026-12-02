# Skill Format: Stile Green Theory (`green_theory`)

> **Origine**: Calibrato su 6 video di riferimento in `01_references/` (`1.268` frame analizzati).
> **Quando usarlo**: Video verticali `9:16 (1080x1920 @ 30fps)` direct-response / business / fitness ad alta energia, con parlato diretto in camera, B-roll dimostrativi e grafiche ad alto contrasto nero + verde neon.

---

## 1. Identità Visiva ("Stile Green Theory")
- **Font**: `Inter` (`700` Bold, `800` ExtraBold, `900` Black) via `@remotion/google-fonts/Inter`.
- **Palette**:
  - **Verde Neon Primario**: `#22F02C` (highlight parole, divisori split-screen, icone, badge pieni)
  - **Gradiente CTA**: `#39FF43` -> `#11C81D` (`border-radius: 999px` + glow `rgba(34, 240, 44, 0.55)`)
  - **Card Scure**: gradiente `rgba(10, 14, 11, 0.90)` -> `rgba(20, 56, 26, 0.94)` con bordo `rgba(34, 240, 44, 0.28)`
  - **Testo**: `#FFFFFF` (primario) | `#0A0D0B` (su badge verdi pieni)
- **Captions**:
  - *Sentence case*, `1–3` parole per riga, **senza box di sfondo**, drop-shadow forte.
  - Parole chiave e nomi brand in `#22F02C` *italic* + glow.

## 2. Ritmo e Componenti Signature
- **Durata media shot**: `2.0s – 3.5s` (media reference `2.62s`), slow zoom camera `1.00 -> 1.03`.
- **Transizioni**: Hard cut serrati + **Green Neon Light Leak** (`GreenFlashTransition`, 6–10 frame) sugli stacchi di blocco narrativo.
- **Componenti Remotion dedicati**:
  - `DarkInfoCard`: card scura con titolo bold italic + dato chiave verde neon + linea sfumata + footer con icona `lucide-react`.
  - `CtaPill`: pillola finale `"Clicca qui"` verde neon con pulsazione elastica.
  - Badge pieni `#22F02C` con testo nero `#0A0D0B` per callout rapidi o sedi.

## 3. Regole Tecniche & Safe Zones (9:16)
- **Safe Zones**: Top `250px`, Bottom `400px`, Right `150px`, Left `60px`.
- **Pre-processing**: `a_roll_cfr.mp4` (`30fps CFR`) -> Whisper word-level -> Auto-Cut (`80ms` padding, `15ms` audio micro-fade) -> Audio finale normalizzato `-14 LUFS`.

## 4. Storico Progetti & Feedback
| Data | Progetto | Note / Correzioni |
| :--- | :--- | :--- |
| 2026-11-21 | `project_01` | Primo test pilota end-to-end validato con stile `Green Theory` (`B1`–`B5`). |
