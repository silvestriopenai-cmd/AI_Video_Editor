"""
Studio-Grade Virtual Background Replacement using Robust Video Matting (RVM ONNX).
- Outputs true decontaminated foreground (fgr) + hair-level alpha matte (pha)
- Recurrent temporal memory (r1..r4) for zero flicker
- Subtle light-wrap from the target background to eliminate edge halos

Usage:
  py -3.11 scripts/replace_bg.py --project project_01 --bg 02_raw_footage/project_01/assets/office_bg.jpg
"""
import argparse
import subprocess
import sys
from pathlib import Path

import cv2
import numpy as np
import onnxruntime as ort


def main() -> None:
    parser = argparse.ArgumentParser(description="Studio-grade RVM background replacement")
    parser.add_argument("--project", required=True, help="Project folder inside 02_raw_footage/")
    parser.add_argument("--bg", required=True, help="Path to background image")
    parser.add_argument("--blur", type=int, default=7, help="Background bokeh blur kernel (odd int)")
    args = parser.parse_args()

    root = Path(__file__).resolve().parent.parent
    work_dir = root / "02_raw_footage" / args.project / "work"
    input_video = work_dir / "a_roll_clean.mp4"
    temp_video = work_dir / "a_roll_clean_bg_noaudio.mp4"
    output_video = work_dir / "a_roll_clean_bg.mp4"
    model_path = root / "scripts" / "models" / "rvm_mobilenetv3_fp32.onnx"

    bg_path = Path(args.bg)
    if not bg_path.is_absolute():
        bg_path = root / bg_path

    if not input_video.exists() or not bg_path.exists() or not model_path.exists():
        print("[ERROR] Missing input video, background image, or RVM ONNX model.", file=sys.stderr)
        sys.exit(1)

    cap = cv2.VideoCapture(str(input_video))
    fps = cap.get(cv2.CAP_PROP_FPS) or 30.0
    width = int(cap.get(cv2.CAP_PROP_FRAME_WIDTH))
    height = int(cap.get(cv2.CAP_PROP_FRAME_HEIGHT))
    total_frames = int(cap.get(cv2.CAP_PROP_FRAME_COUNT))

    # Load and cover-crop background image
    bg_raw = cv2.imread(str(bg_path))
    bh, bw = bg_raw.shape[:2]
    scale = max(width / bw, height / bh)
    nw, nh = int(bw * scale), int(bh * scale)
    bg_resized = cv2.resize(bg_raw, (nw, nh), interpolation=cv2.INTER_AREA)
    x0 = (nw - width) // 2
    y0 = (nh - height) // 2
    bg_crop = bg_resized[y0 : y0 + height, x0 : x0 + width]
    if args.blur > 1:
        k = args.blur if args.blur % 2 == 1 else args.blur + 1
        bg_crop = cv2.GaussianBlur(bg_crop, (k, k), 0)

    # RGB float32 [0..1] for RVM compositing + blurred bg for light wrap
    bg_rgb = cv2.cvtColor(bg_crop, cv2.COLOR_BGR2RGB).astype(np.float32) / 255.0
    bg_wrap = cv2.GaussianBlur(bg_rgb, (31, 31), 0)

    providers = ["CUDAExecutionProvider", "CPUExecutionProvider"]
    sess = ort.InferenceSession(str(model_path), providers=providers)

    # Initialize RVM recurrent states
    rec = [np.zeros((1, 1, 1, 1), dtype=np.float32) for _ in range(4)]
    downsample_ratio = np.array([0.45], dtype=np.float32)

    fourcc = cv2.VideoWriter_fourcc(*"mp4v")
    writer = cv2.VideoWriter(str(temp_video), fourcc, fps, (width, height))

    frame_idx = 0
    while True:
        ret, frame_bgr = cap.read()
        if not ret:
            break

        frame_rgb = cv2.cvtColor(frame_bgr, cv2.COLOR_BGR2RGB).astype(np.float32) / 255.0
        src = np.transpose(frame_rgb, (2, 0, 1))[None, ...]  # (1, 3, H, W)

        fgr, pha, *rec = sess.run(
            None,
            {
                "src": src,
                "r1i": rec[0],
                "r2i": rec[1],
                "r3i": rec[2],
                "r4i": rec[3],
                "downsample_ratio": downsample_ratio,
            },
        )

        # fgr: (1, 3, H, W), pha: (1, 1, H, W)
        fgr_hwc = np.transpose(fgr[0], (1, 2, 0))
        alpha = pha[0, 0]

        # Tighten faint edge halo slightly while keeping hair detail
        alpha = np.clip((alpha - 0.05) / 0.93, 0.0, 1.0)
        alpha_3 = alpha[:, :, None]

        # Subtle ambient light-wrap on outer edges for natural integration
        eroded = cv2.erode(alpha, np.ones((5, 5), np.uint8), iterations=1)
        edge_rim = np.clip(alpha - eroded, 0.0, 1.0)[:, :, None]
        fgr_wrapped = np.clip(fgr_hwc * (1.0 - 0.18 * edge_rim) + bg_wrap * (0.18 * edge_rim), 0.0, 1.0)

        comp_rgb = fgr_wrapped * alpha_3 + bg_rgb * (1.0 - alpha_3)
        comp_bgr = cv2.cvtColor((np.clip(comp_rgb, 0.0, 1.0) * 255.0).astype(np.uint8), cv2.COLOR_RGB2BGR)
        writer.write(comp_bgr)
        frame_idx += 1

    cap.release()
    writer.release()

    # Re-encode with H.264 + copy original audio cleanly
    subprocess.check_call(
        [
            "ffmpeg",
            "-y",
            "-hide_banner",
            "-loglevel",
            "error",
            "-i",
            str(temp_video),
            "-i",
            str(input_video),
            "-map",
            "0:v:0",
            "-map",
            "1:a:0",
            "-r",
            "30",
            "-c:v",
            "libx264",
            "-pix_fmt",
            "yuv420p",
            "-crf",
            "18",
            "-c:a",
            "copy",
            "-movflags",
            "+faststart",
            str(output_video),
        ]
    )
    temp_video.unlink(missing_ok=True)
    print(f"[OK] RVM studio matting completed ({frame_idx}/{total_frames} frames) -> {output_video}")


if __name__ == "__main__":
    main()
