# Brand Kit — Visual Style Guide: Stile Green Theory

> **Stato**: `CALIBRATO (Milestone 2 / RF-05)`
> **Nome Stile**: `Stile Green Theory` (skill salvata in `03_brand_kit/skills/green_theory.md`)
> **Reference analizzate**: 6 video in `01_references/` (`1.268` frame estratti a `2 fps`, durata totale `634.4s`).
> **Identità visiva**: Direct-Response / Authority Business & Fitness (**Stile Green Theory** — alto contrasto, pulito, energico, zero fronzoli generici).

---

## 1. Tipografia
- **Font Primario (Captions, Titoli, CTA)**: `Inter` (caricato via `@remotion/google-fonts/Inter`), pesi `700` (Bold), `800` (ExtraBold), `900` (Black), `letter-spacing: -0.02em`.
- **Stile Sottotitoli (Captions)**:
  - **Sentence case** (maiuscole/minuscole naturali — MAI tutto maiuscolo).
  - **Nessun box o pillola di sfondo** dietro ai sottotitoli: testo pulito direttamente sul video.
  - **Leggibilità**: Bianco puro `#FFFFFF` con drop-shadow morbida e profonda (`0 4px 16px rgba(0, 0, 0, 0.90), 0 1px 4px rgba(0, 0, 0, 0.95)`).
  - **Enfasi Parole Chiave / Brand**: Evidenziazione in **verde neon `#22F02C`** con leggero glow (`0 0 14px rgba(34, 240, 44, 0.45)`). Il nome del brand o termini ad alto impatto usano anche `font-style: italic` + `font-weight: 800`.
  - **Densità**: `1–3` parole per blocco su singola riga.
- **Font Card & Badge**:
  - **Event / Info Card**: `Inter` Bold Italic (`700–800`) per titoli/date, peso `600` per sottotitoli e indirizzi.
  - **Location / Countdown Pill**: `Inter` Bold (`700–800`), testo nero `#0A0D0B` su sfondo verde neon pieno `#22F02C`.
  - **CTA Button ("Clicca qui")**: `Inter` ExtraBold (`800`), testo bianco puro `#FFFFFF`.

---

## 2. Palette Colori (HEX estratti dalle reference)
| Ruolo | Colore HEX / CSS | Utilizzo |
| :--- | :--- | :--- |
| **Brand Neon Green (Accento Primario)** | `#22F02C` | Parole chiave nei sottotitoli, linea divisoria split-screen, icone `MapPin`, badge pieni |
| **Neon Green Light (Highlight / Glow)** | `#39FF43` | Top gradient del bottone CTA, outer glow luminoso (`rgba(34, 240, 44, 0.55)`) |
| **Neon Green Deep (Base Gradient CTA)** | `#11C81D` | Bottom gradient del bottone CTA `"Clicca qui"` |
| **Dark Card Top** | `rgba(10, 14, 11, 0.88)` | Parte superiore delle card informative scure |
| **Dark Card Bottom (Forest Tint)** | `rgba(20, 56, 26, 0.92)` | Sfumatura inferiore verde scuro nelle info card |
| **Testo Primario** | `#FFFFFF` | Sottotitoli standard, titoli card, testo CTA |
| **Testo su Badge Verde** | `#0A0D0B` | Etichette location/countdown su pillola verde piena |
| **Testo Secondario** | `#D4DBD5` | Sottotitoli descrittivi dentro le card scure |
| **Sfondo Fallback Dark** | `#0A0D0B` | Sfondo base composizione |

---

## 3. Componenti UI Signature (Replicabili in Remotion)
1. **CTA Pill `"Clicca qui"` (Chiusura / Call-to-Action)**:
   - Pillola molto arrotondata (`border-radius: 999px`), gradiente verticale verde neon (`#39FF43 -> #11C81D`), bordo luminoso morbido (`2px solid rgba(155, 255, 160, 0.65)`), outer glow (`0 0 28px rgba(34, 240, 44, 0.55)`).
   - Posizionata subito sotto i sottotitoli nella parte medio-bassa (dentro Safe Zone `bottom >= 400px`).
2. **Dark Info / Event Card**:
   - Rettangolo super-arrotondato (`border-radius: 36px`), sfondo gradiente verticale nero -> verde scuro semi-trasparente, titolo bianco bold italic, dato chiave/orario in `#22F02C`, linea orizzontale divisoria verde neon sfumata ai lati (`linear-gradient(90deg, transparent, #22F02C, transparent)`), icona `MapPin` (`lucide-react`) verde neon + indirizzo bianco.
3. **Split-Screen 50/50 (A-roll sopra + B-roll sotto)**:
   - Divisorio orizzontale netto verde neon (`3px solid #22F02C`) con leggero glow.
   - Badge rettangolare arrotondato (`border-radius: 8px`) verde neon pieno `#22F02C` con testo nero bold `#0A0D0B` posizionato appena sotto la linea divisoria (es. nome sede/città).
4. **PiP Preview (Anteprima Testimonianza)**:
   - Finestra rettangolare 16:9 nella metà inferiore con bordo bianco `2px solid #FFFFFF` e pillola verde neon sopra (`Testimonianza fra X`).

---

## 4. Ritmo, Durata Inquadrature e Transizioni
Dall'analisi quantitativa dei 6 video (`242` tagli rilevati su `634.4s` totali):
- **Durata media shot complessiva**: **`2.62s`**
  - Format ad alta energia / promo evento (`1919-39`, `1927-17`): **`1.7s – 2.3s`**
  - Format narrativo / autorità / franchising (`1914-08`, `1917-04`, `1920-52`, `1923-35`): **`2.0s – 4.1s`**
- **Pattern Interrupt**: Alternanza continua tra piano medio alla lavagna/mappa, piano stretto alla scrivania, split-screen 50/50 con B-roll palestra, testimonianze clienti e card informative.
- **Transizioni Signature**:
  - **Hard Cut serrati** (~90% dei cambi) sincronizzati sulla frase parlata.
  - **Green Neon Light Leak / Flash** (`6–10 frame`): flash luminoso verde `#22F02C` con blend `screen` per stacchi energici verso B-roll o cambio macro-sezione.
  - **Whip Pan / Horizontal Motion Blur** (`4–6 frame`): sfocatura direzionale rapida per cambio speaker o location.
- **Animazioni UI**: Ingresso elastico deciso (`SPRING_PRESETS.snappy` / `smooth`), mai dissolvenze lineari lente; slow zoom camera `1.00 -> 1.03` sugli A-roll statici.

---

## 5. Texture, Illuminazione e Color Grading
- **A-Roll**: Immagine nitida, contrasto medio-alto, incarnato naturale/caldo, bianchi puliti (camicia/marmo), zero LUT invasive o grana pesante.
- **B-Roll**: Contrasto incisivo con ombre profonde e accenti verdi LED coerenti con la palette grafica.
- **Overlay**: Glow verde calibrato (mai eccessivo da compromettere la leggibilità del testo).

---

## 6. Reference Analizzate
| File | Durata | Tagli | Media Shot | Note Chiave |
| :--- | :---: | :---: | :---: | :--- |
| `20261121-1914-08.2042337.mp4` | `133.9s` | `49` | `2.73s` | Mappa + scrivania, highlight `GreenTheory` verde neon, CTA finale `"Clicca qui"` |
| `20261121-1917-04.3660227.mp4` | `128.4s` | `68` | `1.89s` | PiP testimonianza con countdown pill verde, B-roll palestra con caption in alto, CTA finale |
| `20261121-1919-39.8303259.mp4` | `38.2s` | `17` | `2.25s` | Promo veloce, Dark Event Card con orario verde + `MapPin`, Green Light Leak transition, CTA |
| `20261121-1920-52.8023198.mp4` | `120.5s` | `29` | `4.16s` | Narrativo/lavagna, alternanza inquadrature strette/larghe, CTA `"Clicca qui"` |
| `20261121-1923-35.3165210.mp4` | `137.2s` | `34` | `4.04s` | Split-screen 50/50 con linea verde neon e badge sede nero-su-verde, B-roll grandangolo palestra |
| `20261121-1927-17.8876629.mp4` | `76.2s` | `45` | `1.69s` | Ritmo altissimo, whip-pan transition, B-roll simbolico (bilancia), highlight frasi in verde neon |
