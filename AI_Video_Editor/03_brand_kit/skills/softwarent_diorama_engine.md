# SoftwaRent — Motore Idee, Script & Produzione Diorama 3D

Sistema ripetibile per generare video verticali (`1080x1920 @ 30fps`) per **SoftwaRent** mirati ad **autonoleggiatori italiani**, ottimizzati per portare lead alla **Consulenza gratuita di 20–30 minuti** (anche in sede).

---

## 1. Mappa Pain Point Autonoleggi (6 Aree Ad Alta Conversione)

1. **Notte & Turisti Stranieri (H24)** — Richieste WhatsApp in DE/PL/EN fuori orario, traduzioni manuali, clienti persi in 10 minuti verso il concorrente.
2. **Questura / Portale CaRGOS** — Inserimento manuale dati patente alle 22:00, errori di sessione, rischio sanzioni.
3. **Flotta & Overbooking** — Fogli Excel/calendari non sincronizzati, doppie prenotazioni ad agosto, chiamate per sapere cos'è libero.
4. **Check-in / Check-out, Danni & Cauzioni** — *"Quel graffio c'era già"*, foto perse su WhatsApp personale, moduli cartacei illeggibili.
5. **Preventivi & Follow-up Persi** — Turisti che chiedono prezzo e spariscono senza acconto perché nessuno li ricontatta in automatico.
6. **Trappola del Gestionale Rigido** — Software preconfezionati che costringono a cambiare metodo di lavoro invece di collegare gli strumenti già usati.

---

## 2. Formula Script Obbligatoria (8 Blocchi + Seamless Loop)

1. **Hook** (0–4s): Orario/cifra/scena iper-specifica (`"Sono le 2:14 di notte..."`).
2. **Introduzione** (4–9s): Cosa vede nei prossimi secondi e beneficio concreto.
3. **Corpo 1** (9–22s): Il dolore vivo visualizzato nel diorama (es. turista che prenota altrove).
4. **Loop Aperto 1** (22–27s): Domanda/frattura di tensione (*"Ma la parte che fa davvero male non è..."*).
5. **Corpo 2** (27–45s): Contrasto con un caso reale/personaggio (es. **Kevin**) + ingresso della **Scintilla `#FF5A1F`** che risolve passo passo.
6. **Loop Aperto 2** (45–52s): Smonta l'obiezione chiave (*"E no, non è il solito chatbot freddo o gestionale rigido..."*).
7. **Corpo 3** (52–62s): Svolta emotiva (`08:00 • PRONTO`, `"Non ha toccato niente"`).
8. **CTA + Seamless Loop** (62–68s): Chiamata all'azione diretta (*"Scrivi `INFO` nei commenti..."*) + frase ponte che si riaggancia sintatticamente all'Hook.

---

## 3. Pipeline Tecnica di Produzione (Standard)

1. **Script & Voce (ElevenLabs)**
   ```powershell
   py scripts/tts_elevenlabs.py --text-file projects/<slug>/script.txt --out projects/<slug>/vo.mp3
   ```
   - Output: `vo.mp3` + `vo.words.json` (timestamp parola-per-parola).
   - SFX su misura: `py scripts/tts_elevenlabs.py --sfx "<prompt>" --duration 1.5 --out projects/<slug>/sfx/<name>.mp3`.
2. **Storyboard Sincronizzato**
   - Salvare in `04_storyboards/<slug>_storyboard.md` mappando i frame reali (`start * 30`) degli 8 blocchi.
3. **Diorama 3D (Blender 5.3.0)**
   - Palette SoftwaRent: `#0B0A07` dark studio, `#FF5A1F` scintilla/accento, `#22C55E` conferme, `#EF4444` alert.
   - Eseguire prima `--render-stills` e ispezionare i frame QA prima di `--render-all`.
   - Encodare PNG → MP4:
     ```powershell
     ffmpeg -y -framerate 30 -i projects/<slug>/blender_frames/frame_%04d.png -c:v libx264 -crf 14 -pix_fmt yuv420p remotion_studio/public/<slug>/diorama_bg.mp4
     ```
4. **Composizione & QA Remotion (`1080x1920 @ 30fps`)**
   - Rispettare Safe Zones (`top: 250`, `bottom: 400`, `left: 60`, `right: 150`), `@remotion/google-fonts`, `spring()` per tutte le card/badge.
   - Verificare 4–6 still con `npx remotion still` prima del render MP4 finale.
