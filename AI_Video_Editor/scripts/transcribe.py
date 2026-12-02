"""
RF-07: Word-level transcription with millisecond timestamps using faster-whisper.
Usage:
  py scripts/transcribe.py --project project_01 [--model small] [--language it]
"""
import argparse
import json
import sys
from pathlib import Path

from faster_whisper import WhisperModel


def main() -> None:
    parser = argparse.ArgumentParser(description="Word-level Whisper transcription (RF-07)")
    parser.add_argument("--project", required=True, help="Project folder name inside 02_raw_footage/")
    parser.add_argument("--input", default=None, help="Optional explicit video/audio input path")
    parser.add_argument("--model", default="small", help="Whisper model size (tiny, base, small, medium, large-v3)")
    parser.add_argument("--language", default="it", help="Spoken language code (e.g. it, en) or 'auto'")
    parser.add_argument("--device", default="auto", choices=["auto", "cpu", "cuda"], help="Compute device")
    args = parser.parse_args()

    root = Path(__file__).resolve().parent.parent
    project_dir = root / "02_raw_footage" / args.project
    cfr_path = project_dir / "a_roll_cfr.mp4"
    input_path = Path(args.input) if args.input else (cfr_path if cfr_path.exists() else project_dir / "a_roll.mp4")
    work_dir = project_dir / "work"
    work_dir.mkdir(parents=True, exist_ok=True)
    output_json = work_dir / "transcript.json"

    if not input_path.exists():
        print(f"[ERROR] Input file not found: {input_path}", file=sys.stderr)
        sys.exit(1)

    device = args.device
    compute_type = "int8"
    if device == "auto":
        device = "cpu"
        compute_type = "int8"

    print(f"[RF-07] Loading faster-whisper model='{args.model}' device='{device}' compute_type='{compute_type}'...")
    model = WhisperModel(args.model, device=device, compute_type=compute_type)

    lang = None if args.language == "auto" else args.language
    print(f"[RF-07] Transcribing {input_path} (language={lang or 'auto'})...")
    segments_iter, info = model.transcribe(
        str(input_path),
        language=lang,
        word_timestamps=True,
        vad_filter=True,
    )

    segments_out = []
    words_out = []

    for seg in segments_iter:
        seg_words = []
        if seg.words:
            for w in seg.words:
                entry = {
                    "word": w.word.strip(),
                    "start": round(float(w.start), 3),
                    "end": round(float(w.end), 3),
                    "probability": round(float(w.probability), 3),
                }
                if entry["word"]:
                    seg_words.append(entry)
                    words_out.append(entry)

        segments_out.append(
            {
                "id": seg.id,
                "start": round(float(seg.start), 3),
                "end": round(float(seg.end), 3),
                "text": seg.text.strip(),
                "words": seg_words,
            }
        )

    payload = {
        "project": args.project,
        "source": str(input_path),
        "language": info.language,
        "language_probability": round(float(info.language_probability), 3),
        "duration": round(float(info.duration), 3),
        "word_count": len(words_out),
        "words": words_out,
        "segments": segments_out,
    }

    output_json.write_text(json.dumps(payload, indent=2, ensure_ascii=False), encoding="utf-8")
    print(f"[OK] Saved {len(words_out)} words to {output_json}")


if __name__ == "__main__":
    main()
