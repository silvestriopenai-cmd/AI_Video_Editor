"""
ElevenLabs TTS (with word-level timestamps) & SFX generator for AI_Video_Editor.

Reads ELEVENLABS_API_KEY and ELEVENLABS_VOICE_ID from AI_Video_Editor/.env
(or process environment). Uses Python stdlib only (no external SDK required).

Examples:
  py scripts/tts_elevenlabs.py --list-voices
  py scripts/tts_elevenlabs.py --text "Ore 22:14. Stai ancora caricando patenti su CaRGOS." --out out/vo.mp3
  py scripts/tts_elevenlabs.py --text-file script.txt --voice-id <VOICE_ID> --out out/vo.mp3
  py scripts/tts_elevenlabs.py --sfx "mechanical flip clock click at night, crisp miniature foley" --duration 1.5 --out out/clock.mp3
"""
from __future__ import annotations

import argparse
import base64
import json
import os
import sys
import urllib.error
import urllib.request
from pathlib import Path
from typing import Any

API_BASE = "https://api.elevenlabs.io/v1"


def load_dotenv(env_path: Path) -> None:
    if not env_path.exists():
        return
    for raw_line in env_path.read_text(encoding="utf-8").splitlines():
        line = raw_line.strip()
        if not line or line.startswith("#") or "=" not in line:
            continue
        key, value = line.split("=", 1)
        key = key.strip()
        value = value.strip().strip('"').strip("'")
        if key and key not in os.environ:
            os.environ[key] = value


def get_api_key() -> str:
    root_dir = Path(__file__).resolve().parent.parent
    load_dotenv(root_dir / ".env")
    api_key = os.environ.get("ELEVENLABS_API_KEY", "").strip()
    if not api_key:
        raise SystemExit("Errore: ELEVENLABS_API_KEY mancante in AI_Video_Editor/.env")
    return api_key


def api_request(
    method: str,
    endpoint: str,
    api_key: str,
    payload: dict[str, Any] | None = None,
    accept: str = "application/json",
) -> bytes:
    url = f"{API_BASE}{endpoint}"
    headers = {
        "xi-api-key": api_key,
        "Accept": accept,
    }
    data = None
    if payload is not None:
        data = json.dumps(payload).encode("utf-8")
        headers["Content-Type"] = "application/json"

    req = urllib.request.Request(url, data=data, headers=headers, method=method)
    try:
        with urllib.request.urlopen(req, timeout=120) as resp:
            return resp.read()
    except urllib.error.HTTPError as exc:
        body = exc.read().decode("utf-8", errors="replace")
        raise SystemExit(f"ElevenLabs HTTP {exc.code}: {body}") from exc


def list_voices(api_key: str) -> None:
    raw = api_request("GET", "/voices", api_key)
    data = json.loads(raw.decode("utf-8"))
    voices = data.get("voices", [])
    if not voices:
        print("Nessuna voce trovata nell'account.")
        return
    print(f"Trovate {len(voices)} voci:\n")
    for v in voices:
        vid = v.get("voice_id", "")
        name = v.get("name", "")
        category = v.get("category", "")
        labels = v.get("labels", {}) or {}
        accent = labels.get("accent", "")
        gender = labels.get("gender", "")
        desc = labels.get("description", "")
        meta = ", ".join(x for x in [category, gender, accent, desc] if x)
        print(f"- {name} | ID: {vid} | {meta}")


def chars_to_words(alignment: dict[str, Any]) -> list[dict[str, Any]]:
    chars = alignment.get("characters") or []
    starts = alignment.get("character_start_times_seconds") or []
    ends = alignment.get("character_end_times_seconds") or []

    words: list[dict[str, Any]] = []
    cur_chars: list[str] = []
    cur_start: float | None = None
    cur_end: float | None = None

    for ch, st, en in zip(chars, starts, ends):
        if ch.isspace():
            if cur_chars and cur_start is not None and cur_end is not None:
                words.append(
                    {
                        "word": "".join(cur_chars),
                        "start": round(float(cur_start), 3),
                        "end": round(float(cur_end), 3),
                    }
                )
                cur_chars = []
                cur_start = None
                cur_end = None
        else:
            if cur_start is None:
                cur_start = float(st)
            cur_end = float(en)
            cur_chars.append(ch)

    if cur_chars and cur_start is not None and cur_end is not None:
        words.append(
            {
                "word": "".join(cur_chars),
                "start": round(float(cur_start), 3),
                "end": round(float(cur_end), 3),
            }
        )
    return words


def generate_tts(
    api_key: str,
    voice_id: str,
    text: str,
    out_path: Path,
    model_id: str = "eleven_multilingual_v2",
    stability: float = 0.45,
    similarity_boost: float = 0.78,
    style: float = 0.25,
    speed: float = 1.0,
) -> None:
    payload: dict[str, Any] = {
        "text": text,
        "model_id": model_id,
        "voice_settings": {
            "stability": stability,
            "similarity_boost": similarity_boost,
            "style": style,
            "use_speaker_boost": True,
            "speed": speed,
        },
    }
    raw = api_request(
        "POST",
        f"/text-to-speech/{voice_id}/with-timestamps?output_format=mp3_44100_128",
        api_key,
        payload=payload,
    )
    data = json.loads(raw.decode("utf-8"))
    audio_b64 = data.get("audio_base64")
    if not audio_b64:
        raise SystemExit("Risposta ElevenLabs senza audio_base64.")

    out_path.parent.mkdir(parents=True, exist_ok=True)
    out_path.write_bytes(base64.b64decode(audio_b64))

    alignment = data.get("normalized_alignment") or data.get("alignment") or {}
    words = chars_to_words(alignment)
    duration = words[-1]["end"] if words else 0.0

    words_path = out_path.with_suffix(".words.json")
    words_payload = {
        "voice_id": voice_id,
        "model_id": model_id,
        "duration_seconds": duration,
        "text": text,
        "words": words,
    }
    words_path.write_text(json.dumps(words_payload, ensure_ascii=False, indent=2), encoding="utf-8")

    print(f"Audio salvato: {out_path}")
    print(f"Timestamp salvati: {words_path} ({len(words)} parole, {duration:.2f}s)")


def generate_sfx(
    api_key: str,
    prompt: str,
    out_path: Path,
    duration_seconds: float | None = None,
    prompt_influence: float = 0.35,
) -> None:
    payload: dict[str, Any] = {
        "text": prompt,
        "prompt_influence": prompt_influence,
    }
    if duration_seconds is not None:
        payload["duration_seconds"] = duration_seconds

    audio_bytes = api_request(
        "POST",
        "/sound-generation?output_format=mp3_44100_128",
        api_key,
        payload=payload,
        accept="audio/mpeg",
    )
    out_path.parent.mkdir(parents=True, exist_ok=True)
    out_path.write_bytes(audio_bytes)
    print(f"SFX salvato: {out_path} ({len(audio_bytes)} bytes)")


def main() -> None:
    parser = argparse.ArgumentParser(description="ElevenLabs TTS + Timestamps & SFX CLI")
    parser.add_argument("--list-voices", action="store_true", help="Elenca le voci disponibili")
    parser.add_argument("--text", type=str, help="Testo da sintetizzare")
    parser.add_argument("--text-file", type=Path, help="File .txt con lo script da sintetizzare")
    parser.add_argument("--sfx", type=str, help="Prompt per generare un effetto sonoro")
    parser.add_argument("--duration", type=float, default=None, help="Durata SFX in secondi (0.5 - 22)")
    parser.add_argument("--voice-id", type=str, default=None, help="Voice ID ElevenLabs")
    parser.add_argument("--model", type=str, default="eleven_multilingual_v2", help="Modello TTS")
    parser.add_argument("--stability", type=float, default=0.45)
    parser.add_argument("--similarity", type=float, default=0.78)
    parser.add_argument("--style", type=float, default=0.25)
    parser.add_argument("--speed", type=float, default=1.0)
    parser.add_argument("--out", type=Path, help="File MP3 di output")
    args = parser.parse_args()

    api_key = get_api_key()

    if args.list_voices:
        list_voices(api_key)
        return

    if args.sfx:
        if not args.out:
            raise SystemExit("Specifica --out per salvare l'SFX.")
        generate_sfx(api_key, args.sfx, args.out, duration_seconds=args.duration)
        return

    text = args.text
    if args.text_file:
        text = args.text_file.read_text(encoding="utf-8").strip()
    if not text:
        raise SystemExit("Specifica --text, --text-file, --sfx oppure --list-voices.")
    if not args.out:
        raise SystemExit("Specifica --out per salvare l'audio.")

    voice_id = (args.voice_id or os.environ.get("ELEVENLABS_VOICE_ID", "")).strip()
    if not voice_id:
        raise SystemExit(
            "Errore: specifica --voice-id oppure imposta ELEVENLABS_VOICE_ID in AI_Video_Editor/.env"
        )

    generate_tts(
        api_key=api_key,
        voice_id=voice_id,
        text=text,
        out_path=args.out,
        model_id=args.model,
        stability=args.stability,
        similarity_boost=args.similarity,
        style=args.style,
        speed=args.speed,
    )


if __name__ == "__main__":
    main()
