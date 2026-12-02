"""
Cinematic DSLR Bokeh + Teal-and-Orange Color Grade using RVM (Robust Video Matting).
Keeps the subject tack-sharp while blurring the background with shallow depth-of-field
and applying a warm-subject / teal-background film grade + subtle vignette.

Usage:
  py -3.11 scripts/cinema_grade.py --input <in.mp4> --output <out.mp4> [--blur 25]
"""
import argparse
import subprocess
import sys
from pathlib import Path

import cv2
import numpy as np
import onnxruntime as ort


def apply_cinema_grade(bg_rgb: np.ndarray, fg_rgb: np.ndarray, alpha: np.ndarray) -> np.ndarray:
    # 1. Background: subtle teal-cyan shift + slightly lower exposure for depth separation
    bg_graded = bg_rgb.copy()
    bg_graded[:, :, 0] *= 0.86  # slightly less red in bg -> teal-cyan vibe
    bg_graded[:, :, 1] *= 0.98
    bg_graded[:, :, 2] = np.clip(bg_graded[:, :, 2] * 1.06, 0.0, 1.0)
    bg_graded *= 0.90

    # 2. Foreground: warm golden key-light + crisp micro-contrast
    fg_graded = fg_rgb.copy()
    fg_graded[:, :, 0] = np.clip(fg_graded[:, :, 0] * 1.05, 0.0, 1.0)
    fg_graded[:, :, 1] = np.clip(fg_graded[:, :, 1] * 1.02, 0.0, 1.0)
    fg_graded[:, :, 2] *= 0.96

    a3 = alpha[:, :, None]
    comp = fg_graded * a3 + bg_graded * (1.0 - a3)

    # 3. Filmic S-curve contrast
    comp = np.clip((comp - 0.5) * 1.12 + 0.5, 0.0, 1.0)
    return comp


def main() -> None:
    parser = argparse.ArgumentParser(description="DSLR Bokeh + Cinema Grade via RVM")
    parser.add_argument("--input", required=True)
    parser.add_argument("--output", required=True)
    parser.add_argument("--blur", type=int, default=25)
    parser.add_argument("--max-frames", type=int, default=0, help="Optional cap on frames")
    args = parser.parse_args()

    root = Path(__file__).resolve().parent.parent
    model_path = root / "scripts" / "models" / "rvm_mobilenetv3_fp32.onnx"
    in_path = Path(args.input)
    out_path = Path(args.output)
    tmp_path = out_path.with_suffix(".tmp.mp4")

    if not in_path.exists() or not model_path.exists():
        print("[ERROR] Missing input video or RVM model.", file=sys.stderr)
        sys.exit(1)

    cap = cv2.VideoCapture(str(in_path))
    fps = cap.get(cv2.CAP_PROP_FPS) or 30.0
    width = int(cap.get(cv2.CAP_PROP_FRAME_WIDTH))
    height = int(cap.get(cv2.CAP_PROP_FRAME_HEIGHT))

    # Precompute soft cinematic vignette
    yy, xx = np.mgrid[0:height, 0:width].astype(np.float32)
    nx = (xx - width * 0.5) / (width * 0.5)
    ny = (yy - height * 0.5) / (height * 0.5)
    vignette = np.clip(1.0 - 0.22 * (nx * nx + ny * ny), 0.72, 1.0)[:, :, None]

    k = args.blur if args.blur % 2 == 1 else args.blur + 1
    sess = ort.InferenceSession(str(model_path), providers=["CPUExecutionProvider"])
    rec = [np.zeros((1, 1, 1, 1), dtype=np.float32) for _ in range(4)]
    ds = np.array([0.45], dtype=np.float32)

    writer = cv2.VideoWriter(str(tmp_path), cv2.VideoWriter_fourcc(*"mp4v"), fps, (width, height))
    idx = 0
    while True:
        if args.max_frames and idx >= args.max_frames:
            break
        ret, frame_bgr = cap.read()
        if not ret:
            break

        frame_rgb = cv2.cvtColor(frame_bgr, cv2.COLOR_BGR2RGB).astype(np.float32) / 255.0
        src = np.transpose(frame_rgb, (2, 0, 1))[None, ...]
        _, pha, *rec = sess.run(
            None,
            {"src": src, "r1i": rec[0], "r2i": rec[1], "r3i": rec[2], "r4i": rec[3], "downsample_ratio": ds},
        )
        alpha = np.clip((pha[0, 0] - 0.06) / 0.92, 0.0, 1.0)
        alpha = cv2.GaussianBlur(alpha, (5, 5), 0)

        bg_blur = cv2.GaussianBlur(frame_rgb, (k, k), 0)
        comp = apply_cinema_grade(bg_blur, frame_rgb, alpha) * vignette
        out_bgr = cv2.cvtColor((np.clip(comp, 0.0, 1.0) * 255.0).astype(np.uint8), cv2.COLOR_RGB2BGR)
        writer.write(out_bgr)
        idx += 1

    cap.release()
    writer.release()

    subprocess.check_call(
        [
            "ffmpeg", "-y", "-hide_banner", "-loglevel", "error",
            "-i", str(tmp_path), "-i", str(in_path),
            "-map", "0:v:0", "-map", "1:a:0",
            "-r", "30", "-c:v", "libx264", "-pix_fmt", "yuv420p", "-crf", "18",
            "-c:a", "copy", "-shortest", "-movflags", "+faststart",
            str(out_path),
        ]
    )
    tmp_path.unlink(missing_ok=True)
    print(f"[OK] Cinema graded ({idx} frames) -> {out_path}")


if __name__ == "__main__":
    main()
