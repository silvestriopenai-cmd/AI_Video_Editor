"""
RF-08: Automatic silence removal (Auto-Cut) and timestamp remapping.
Produces:
  - 02_raw_footage/<project>/work/a_roll_clean.mp4
  - 02_raw_footage/<project>/work/cuts.json
  - 02_raw_footage/<project>/work/transcript_clean.json (if transcript.json exists)

Usage:
  py scripts/autocut.py --project project_01 [--noise -35dB] [--min-silence 0.35] [--pad 0.08]
"""
import argparse
import json
import re
import subprocess
import sys
from pathlib import Path


def probe_duration(video_path: Path) -> float:
    cmd = [
        "ffprobe",
        "-v",
        "error",
        "-show_entries",
        "format=duration",
        "-of",
        "default=noprint_wrappers=1:nokey=1",
        str(video_path),
    ]
    out = subprocess.check_output(cmd, text=True).strip()
    return float(out)


def detect_silences(video_path: Path, noise: str, min_silence: float) -> list[tuple[float, float]]:
    cmd = [
        "ffmpeg",
        "-hide_banner",
        "-i",
        str(video_path),
        "-af",
        f"silencedetect=noise={noise}:d={min_silence}",
        "-f",
        "null",
        "-",
    ]
    proc = subprocess.run(cmd, stderr=subprocess.PIPE, stdout=subprocess.DEVNULL, text=True, check=False)
    silences: list[tuple[float, float]] = []
    current_start: float | None = None

    for line in proc.stderr.splitlines():
        m_start = re.search(r"silence_start:\s*([0-9.]+)", line)
        if m_start:
            current_start = float(m_start.group(1))
        m_end = re.search(r"silence_end:\s*([0-9.]+)", line)
        if m_end and current_start is not None:
            silences.append((current_start, float(m_end.group(1))))
            current_start = None

    return silences


def compute_keep_segments(
    duration: float, silences: list[tuple[float, float]], pad: float
) -> list[tuple[float, float]]:
    if not silences:
        return [(0.0, round(duration, 3))]

    keeps: list[tuple[float, float]] = []
    cursor = 0.0
    for s_start, s_end in silences:
        seg_start = max(0.0, cursor - (pad if cursor > 0 else 0.0))
        seg_end = min(duration, s_start + pad)
        if seg_end - seg_start > 0.05:
            keeps.append((round(seg_start, 3), round(seg_end, 3)))
        cursor = s_end

    if duration - cursor > 0.05:
        seg_start = max(0.0, cursor - pad)
        keeps.append((round(seg_start, 3), round(duration, 3)))

    # Merge overlapping segments
    merged: list[tuple[float, float]] = []
    for start, end in keeps:
        if merged and start <= merged[-1][1] + 0.02:
            merged[-1] = (merged[-1][0], max(merged[-1][1], end))
        else:
            merged.append((start, end))
    return merged


def remap_timestamp(t: float, keeps: list[tuple[float, float]]) -> float | None:
    offset = 0.0
    for start, end in keeps:
        if start <= t <= end:
            return round(offset + (t - start), 3)
        offset += end - start
    return None


def main() -> None:
    parser = argparse.ArgumentParser(description="Auto-Cut silence remover (RF-08)")
    parser.add_argument("--project", required=True, help="Project folder name inside 02_raw_footage/")
    parser.add_argument("--noise", default="-35dB", help="Silence noise floor (default -35dB)")
    parser.add_argument("--min-silence", type=float, default=0.35, help="Min silence duration in seconds")
    parser.add_argument("--pad", type=float, default=0.08, help="Padding around speech in seconds")
    parser.add_argument("--fps", type=int, default=30, help="Constant output FPS (default 30)")
    args = parser.parse_args()

    root = Path(__file__).resolve().parent.parent
    project_dir = root / "02_raw_footage" / args.project
    cfr_path = project_dir / "a_roll_cfr.mp4"
    input_path = cfr_path if cfr_path.exists() else project_dir / "a_roll.mp4"
    work_dir = project_dir / "work"
    work_dir.mkdir(parents=True, exist_ok=True)
    output_video = work_dir / "a_roll_clean.mp4"
    cuts_json = work_dir / "cuts.json"

    if not input_path.exists():
        print(f"[ERROR] Input file not found: {input_path}", file=sys.stderr)
        sys.exit(1)

    duration = probe_duration(input_path)
    silences = detect_silences(input_path, args.noise, args.min_silence)
    keeps = compute_keep_segments(duration, silences, args.pad)

    print(
        f"[RF-08] Duration={duration:.2f}s | Silences={len(silences)} | Kept segments={len(keeps)}"
    )

    cuts_payload = {
        "project": args.project,
        "original_duration": round(duration, 3),
        "cleaned_duration": round(sum(e - s for s, e in keeps), 3),
        "keep_segments": [{"start": s, "end": e} for s, e in keeps],
    }
    cuts_json.write_text(json.dumps(cuts_payload, indent=2), encoding="utf-8")

    # Build FFmpeg filter_complex trim + 15ms micro-fade (anti-click) + concat
    filter_parts = []
    concat_inputs = []
    fade_sec = 0.015
    for i, (start, end) in enumerate(keeps):
        seg_dur = max(0.05, end - start)
        fade_out_start = max(0.0, seg_dur - fade_sec)
        filter_parts.append(
            f"[0:v]trim=start={start}:end={end},setpts=PTS-STARTPTS[v{i}];"
            f"[0:a]atrim=start={start}:end={end},asetpts=PTS-STARTPTS,"
            f"afade=t=in:st=0:d={fade_sec},afade=t=out:st={fade_out_start:.3f}:d={fade_sec}[a{i}];"
        )
        concat_inputs.append(f"[v{i}][a{i}]")

    filter_complex = (
        "".join(filter_parts)
        + f"{''.join(concat_inputs)}concat=n={len(keeps)}:v=1:a=1[vout][aout]"
    )

    cmd = [
        "ffmpeg",
        "-y",
        "-i",
        str(input_path),
        "-filter_complex",
        filter_complex,
        "-map",
        "[vout]",
        "-map",
        "[aout]",
        "-r",
        str(args.fps),
        "-c:v",
        "libx264",
        "-pix_fmt",
        "yuv420p",
        "-crf",
        "18",
        "-c:a",
        "aac",
        "-b:a",
        "192k",
        "-ar",
        "48000",
        str(output_video),
    ]
    subprocess.check_call(cmd)
    print(f"[OK] Clean A-roll written to {output_video}")

    # Remap transcript.json if present
    transcript_path = work_dir / "transcript.json"
    if transcript_path.exists():
        data = json.loads(transcript_path.read_text(encoding="utf-8"))
        remapped_words = []
        for w in data.get("words", []):
            new_start = remap_timestamp(w["start"], keeps)
            new_end = remap_timestamp(w["end"], keeps)
            if new_start is not None and new_end is not None and new_end >= new_start:
                remapped_words.append({**w, "start": new_start, "end": new_end})

        clean_transcript = {
            **data,
            "source": str(output_video),
            "duration": cuts_payload["cleaned_duration"],
            "word_count": len(remapped_words),
            "words": remapped_words,
        }
        out_transcript = work_dir / "transcript_clean.json"
        out_transcript.write_text(
            json.dumps(clean_transcript, indent=2, ensure_ascii=False), encoding="utf-8"
        )
        print(f"[OK] Remapped {len(remapped_words)} words to {out_transcript}")


if __name__ == "__main__":
    main()
