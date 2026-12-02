"""
Composite green-screen 3D monkey dancer onto dance_cine.mp4 using RVM + HSV despill + soft floor shadow.
"""
import subprocess
from pathlib import Path
import cv2
import numpy as np
import onnxruntime as ort

root = Path(r"c:\Users\amore\Desktop\VideoEditor\AI_Video_Editor")
pub = root / "remotion_studio/public/tuku_taka"
monkey_path = root / "02_raw_footage/tuku_taka/assets/monkey_dance_raw.mp4"
dance_path = pub / "dance_cine.mp4"
out_path = pub / "dance_with_monkey.mp4"
tmp_path = pub / "dance_with_monkey.tmp.mp4"
model_path = root / "scripts/models/rvm_mobilenetv3_fp32.onnx"

cap_d = cv2.VideoCapture(str(dance_path))
cap_m = cv2.VideoCapture(str(monkey_path))
fps = cap_d.get(cv2.CAP_PROP_FPS) or 30.0
W = int(cap_d.get(cv2.CAP_PROP_FRAME_WIDTH))   # 1080
H = int(cap_d.get(cv2.CAP_PROP_FRAME_HEIGHT))  # 1920

# Target size and position for monkey on the right side (much smaller, boots flush on floor y~1560)
MK_W, MK_H = 340, 604
X_OFF, Y_OFF = 560, 1030

sess = ort.InferenceSession(str(model_path), providers=["CPUExecutionProvider"])
rec = [np.zeros((1, 1, 1, 1), dtype=np.float32) for _ in range(4)]
ds = np.array([0.5], dtype=np.float32)

# Soft elliptical contact shadow on the floor under monkey's boots
shadow_mask = np.zeros((H, W), dtype=np.float32)
cv2.ellipse(shadow_mask, (X_OFF + MK_W // 2, Y_OFF + int(MK_H * 0.88)), (105, 18), 0, 0, 360, 0.45, -1)
shadow_mask = cv2.GaussianBlur(shadow_mask, (41, 19), 0)[:, :, None]

writer = cv2.VideoWriter(str(tmp_path), cv2.VideoWriter_fourcc(*"mp4v"), fps, (W, H))
idx = 0
while True:
    ret_d, bg_bgr = cap_d.read()
    if not ret_d:
        break
    ret_m, mk_bgr = cap_m.read()
    if not ret_m:
        # hold last monkey frame if 1-2 frames shorter
        cap_m.set(cv2.CAP_PROP_POS_FRAMES, max(0, int(cap_m.get(cv2.CAP_PROP_FRAME_COUNT)) - 1))
        ret_m, mk_bgr = cap_m.read()

    mk_rgb = cv2.cvtColor(mk_bgr, cv2.COLOR_BGR2RGB).astype(np.float32) / 255.0
    src = np.transpose(mk_rgb, (2, 0, 1))[None, ...]
    _, pha, *rec = sess.run(
        None, {"src": src, "r1i": rec[0], "r2i": rec[1], "r3i": rec[2], "r4i": rec[3], "downsample_ratio": ds}
    )
    alpha = np.clip((pha[0, 0] - 0.08) / 0.88, 0.0, 1.0)

    # Despill green fringe from monkey RGB
    r, g, b = mk_rgb[:, :, 0], mk_rgb[:, :, 1], mk_rgb[:, :, 2]
    max_rb = np.maximum(r, b)
    g_despilled = np.minimum(g, max_rb * 1.04)
    mk_clean = np.stack([r, g_despilled, b], axis=2)

    # Resize monkey + alpha to target canvas placement
    mk_resized = cv2.resize(mk_clean, (MK_W, MK_H), interpolation=cv2.INTER_AREA)
    a_resized = cv2.resize(alpha, (MK_W, MK_H), interpolation=cv2.INTER_AREA)
    a_resized = cv2.GaussianBlur(a_resized, (3, 3), 0)[:, :, None]

    # Match warm lighting on monkey slightly
    mk_resized[:, :, 0] = np.clip(mk_resized[:, :, 0] * 1.04, 0.0, 1.0)
    mk_resized[:, :, 2] *= 0.96

    canvas = cv2.cvtColor(bg_bgr, cv2.COLOR_BGR2RGB).astype(np.float32) / 255.0
    # Apply subtle floor contact shadow first
    canvas = canvas * (1.0 - shadow_mask)

    # Composite monkey inside clipped region
    y1, y2 = Y_OFF, min(H, Y_OFF + MK_H)
    x1, x2 = X_OFF, min(W, X_OFF + MK_W)
    my2, mx2 = y2 - y1, x2 - x1
    roi = canvas[y1:y2, x1:x2]
    a_roi = a_resized[:my2, :mx2]
    mk_roi = mk_resized[:my2, :mx2]
    canvas[y1:y2, x1:x2] = mk_roi * a_roi + roi * (1.0 - a_roi)

    out_bgr = cv2.cvtColor((np.clip(canvas, 0.0, 1.0) * 255.0).astype(np.uint8), cv2.COLOR_RGB2BGR)
    writer.write(out_bgr)
    idx += 1

cap_d.release()
cap_m.release()
writer.release()

subprocess.check_call([
    "ffmpeg", "-y", "-hide_banner", "-loglevel", "error",
    "-i", str(tmp_path), "-i", str(dance_path),
    "-map", "0:v:0", "-map", "1:a:0",
    "-r", "30", "-c:v", "libx264", "-pix_fmt", "yuv420p", "-crf", "18",
    "-c:a", "copy", "-shortest", "-movflags", "+faststart", str(out_path)
])
tmp_path.unlink(missing_ok=True)
print(f"[OK] Monkey duo composited ({idx} frames) -> {out_path}")
