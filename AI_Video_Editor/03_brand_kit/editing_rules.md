# Brand Kit — Editing Rules (Calibrato da Reference Reali)

> **Stato**: `CALIBRATO (Milestone 2 / RF-06)`

---

## 1. Specifiche Tecniche Output
- **Formato predefinito**: `9:16` (`1080x1920`) per Reels / TikTok / Shorts / Meta Ads *(alternativa `16:9` `1920x1080` solo su richiesta)*
- **Framerate**: `30 fps` costanti (`CFR` obbligatorio via `remotion_studio/scripts/preprocess.ps1`)
- **Codec Video**: H.264 (`libx264`), `yuv420p`, `crf 18`, `+faststart`
- **Codec Audio**: AAC `48kHz`, `192kbps`

## 2. Lingua e Sottotitoli (Captions)
- **Lingua Parlata**: Italiano (`it`)
- **Lingua Sottotitoli**: Italiano (`it`)
- **Regole Captions (da reference)**:
  - **Sentence case** (NO tutto maiuscolo), `1–3` parole per blocco su singola riga.
  - **Nessun box scuro di sfondo**: testo bianco puro `#FFFFFF` con drop-shadow forte.
  - **Highlight parole chiave / brand**: colorare in verde neon `#22F02C` (+ `italic` su nomi brand/enfasi forte) solo le parole ad alto valore semantico (non evidenziare articoli o preposizioni).
  - **Posizione**: centro-basso (`y ~ 58%–64%`), sempre sopra eventuali card o bottone CTA `"Clicca qui"`. Su B-roll ad alta densità visiva (es. palestra in movimento), spostare temporaneamente nel terzo superiore dentro la Safe Zone.

## 3. Safe Zones Social 9:16 (`1080x1920`)
Rigidamente allineate a `AGENTS.md` e `remotion_studio/src/constants.ts`:
- **Top**: `>= 250px`
- **Bottom**: `>= 400px`
- **Right**: `>= 150px`
- **Left**: `>= 60px`

## 4. Pre-Processing & Pulizia A-Roll (Auto-Cut)
- **Normalizzazione CFR**: Obbligatorio convertire `a_roll.mp4` -> `a_roll_cfr.mp4` (`30fps CFR`) prima di trascrivere.
- **Rimozione silenzi**: Tagliare pause `> 0.35s` sotto `-35 dB`.
- **Padding anti-troncamento**: `50–100ms` (default `80ms`) prima e dopo ogni segmento parlato.
- **Anti-Click Audio**: Micro-fade `15ms` (`afade`) in ingresso e uscita su ogni giunzione di taglio.
- **Retake**: Tenere sempre l'ultimo take pulito; su tagli consecutivi applicare punch-in alternato (`1.00x <-> 1.07x`) o cambio piano/B-roll.

## 5. Ritmo & Alternanza A-Roll / B-Roll / Grafiche
- **Cadenza target**: cambio visivo ogni **`2.0s – 3.5s`** (media reference `2.62s`; massimo `4.2s` continuo su A-roll narrativo).
- **Split-Screen 50/50**: Usare quando si mostrano prove reali (sedi, risultati, testimonianze) mantenendo lo speaker nella metà superiore, divisorio neon `#22F02C` al centro e badge location subito sotto.
- **Transizioni**: Hard cut di default; usare **Green Neon Flash** (`6–10 frame`) o **Whip Pan** (`4–6 frame`) solo nei cambi di blocco narrativo principali (max 2–4 per minuto).
- **Chiusura / CTA**: Negli ultimi `5–10s`, inserire la pillola verde neon `"Clicca qui"` appena sotto i sottotitoli quando lo speaker invita all'azione.

## 6. Audio & Sound Design
- **Voce (A-roll)**: Priorità assoluta, normalizzata a `-14 LUFS` (True Peak `-1.5 dBTP`).
- **Musica di sottofondo**: Ducking automatico tra `-20 dB` e `-24 dB` sotto la voce.
- **SFX**: Whoosh morbidi su Green Flash / Whip Pan e pop leggeri su ingresso Card / CTA (`-10 dB` a `-14 dB`).
