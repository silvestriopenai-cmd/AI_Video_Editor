from __future__ import annotations

import json
import os
import subprocess
from pathlib import Path
from typing import Dict, List, Optional

from ..core.models import MagiProject, SegmentItem, SegmentStatus
from ..core.project_store import get_project_dir, save_project, sync_to_remotion_public

DEFAULT_BLENDER_EXE = r"C:\Program Files\Blender Foundation\Blender 5.3\blender.exe"

BLENDER_GENERATOR_SCRIPT = r'''
import json
import math
import os
import sys
import bpy

argv = sys.argv
cfg_path = argv[argv.index("--") + 1]
cfg = json.loads(open(cfg_path, encoding="utf-8").read())

bpy.ops.wm.read_factory_settings(use_empty=True)
scene = bpy.context.scene
scene.render.engine = "BLENDER_WORKBENCH"
scene.display.shading.light = "STUDIO"
scene.display.shading.color_type = "MATERIAL"

fps = int(cfg["fps"])
scene.render.fps = fps
w, h = cfg["width"], cfg["height"]
scene.render.resolution_x = w
scene.render.resolution_y = h
scene.render.resolution_percentage = 100
scene.frame_start = 0
scene.frame_end = int(cfg["total_frames"]) - 1
scene.render.image_settings.file_format = "PNG"

def hex_to_rgba(hx):
    hx = hx.lstrip("#")
    return tuple(int(hx[i:i+2], 16) / 255.0 for i in (0, 2, 4)) + (1.0,)

def make_proxy_mat(name, rgba):
    mat = bpy.data.materials.new(name)
    mat.diffuse_color = rgba
    return mat

# Location geometry: Monopoli Harbor / Pier / Bastion Seafront proxy
mat_pier = make_proxy_mat("MAT_Pier", (0.55, 0.54, 0.50, 1.0))
mat_sea = make_proxy_mat("MAT_Sea", (0.08, 0.34, 0.52, 1.0))
mat_wall = make_proxy_mat("MAT_OldTownWall", (0.76, 0.72, 0.64, 1.0))
mat_car = make_proxy_mat("MAT_Car_Green", hex_to_rgba(cfg.get("car_hex", "#00E676")))
mat_char = make_proxy_mat("MAT_Protagonist_Red", hex_to_rgba(cfg.get("char_hex", "#E63946")))
mat_prop = make_proxy_mat("MAT_Christmas_Gold", (1.0, 0.78, 0.22, 1.0))

# Ground pier (road along Monopoli waterfront)
bpy.ops.mesh.primitive_cube_add(size=1.0, location=(0.0, 10.0, -0.15))
pier = bpy.context.active_object
pier.name = "ENV_Monopoli_Waterfront"
pier.scale = (8.0, 40.0, 0.3)
pier.data.materials.append(mat_pier)

# Adriatic Sea on the right
bpy.ops.mesh.primitive_plane_add(size=60.0, location=(28.0, 12.0, -0.25))
sea = bpy.context.active_object
sea.name = "ENV_Adriatic_Sea"
sea.data.materials.append(mat_sea)

# Historic Old Town buildings / bastions on the left (Monopoli harbor silhouette)
for idx, y_pos in enumerate([-2.0, 5.5, 13.0, 20.5, 28.0]):
    bh = 5.4 + (idx % 3) * 1.6
    bpy.ops.mesh.primitive_cube_add(size=1.0, location=(-6.8, y_pos, bh / 2.0))
    b = bpy.context.active_object
    b.name = f"ENV_Bastion_{idx}"
    b.scale = (4.8, 6.2, bh)
    b.data.materials.append(mat_wall)

# Festive street lamps along waterfront
for idx, y_pos in enumerate([0.0, 7.0, 14.0, 21.0, 28.0]):
    bpy.ops.mesh.primitive_cylinder_add(radius=0.14, depth=0.35, location=(-3.6, y_pos, 3.8))
    lamp = bpy.context.active_object
    lamp.name = f"PROP_XmasLamp_{idx}"
    lamp.data.materials.append(mat_prop)

# Proxy Car with recognizable SUV silhouette (lower chassis + cabin + 4 wheels)
car = bpy.data.objects.new("PRODUCT_RentalCar", None)
scene.collection.objects.link(car)

bpy.ops.mesh.primitive_cube_add(size=1.0, location=(0.0, 0.0, 0.55))
chassis = bpy.context.active_object
chassis.scale = (1.85, 4.35, 0.72)
chassis.data.materials.append(mat_car)
chassis.parent = car

bpy.ops.mesh.primitive_cube_add(size=1.0, location=(0.0, -0.25, 1.15))
cabin = bpy.context.active_object
cabin.scale = (1.55, 2.35, 0.62)
cabin.data.materials.append(mat_car)
cabin.parent = car

mat_wheel = make_proxy_mat("MAT_Wheel_Dark", (0.08, 0.08, 0.09, 1.0))
for wx in (-0.9, 0.9):
    for wy in (-1.35, 1.35):
        bpy.ops.mesh.primitive_cylinder_add(radius=0.36, depth=0.28, location=(wx, wy, 0.36), rotation=(0.0, math.radians(90.0), 0.0))
        wh = bpy.context.active_object
        wh.data.materials.append(mat_wheel)
        wh.parent = car

# Hero Protagonist (torso + head sphere) standing beside the harbor
hero = bpy.data.objects.new("CHAR_Protagonist", None)
scene.collection.objects.link(hero)
hero.location = (-2.1, 1.2, 0.0)

bpy.ops.mesh.primitive_cylinder_add(radius=0.28, depth=1.35, location=(0.0, 0.0, 0.72))
torso = bpy.context.active_object
torso.data.materials.append(mat_char)
torso.parent = hero

bpy.ops.mesh.primitive_uv_sphere_add(radius=0.20, location=(0.0, 0.0, 1.62))
head = bpy.context.active_object
head.data.materials.append(mat_char)
head.parent = hero

# Animate car subtle drive across waterfront during shots
total_f = int(cfg["total_frames"])
car.location = (0.0, 2.0, 0.0)
car.keyframe_insert(data_path="location", frame=0)
car.location = (0.0, 11.0, 0.0)
car.keyframe_insert(data_path="location", frame=max(1, total_f // 2))
car.location = (0.0, 20.0, 0.0)
car.keyframe_insert(data_path="location", frame=max(2, total_f - 1))

# Camera + Target Empty driven directly by shotlist JSON (wider 9:16 vertical cinema framing)
target = bpy.data.objects.new("EMPTY_CamTarget", None)
scene.collection.objects.link(target)
bpy.ops.object.camera_add(location=(5.5, -5.5, 2.2))
cam = bpy.context.active_object
cam.name = "CAM_Director"
scene.collection.objects.link(cam) if cam.name not in scene.collection.objects else None
cns = cam.constraints.new("TRACK_TO")
cns.target = target
cns.track_axis = "TRACK_NEGATIVE_Z"
cns.up_axis = "UP_Y"
scene.camera = cam

# Build camera path per shot from shotlist
for s in cfg["shots"]:
    sf = int(s["start_frame"])
    ef = int(s["end_frame"])
    lens = min(28.0, float(s.get("lens_mm", 26)))
    move = s.get("camera_move", "dolly")
    override = s.get("camera_override") or {}

    if move == "static":
        p0 = override.get("start_loc", (2.8, -5.2, 1.8))
        p1 = override.get("end_loc", (1.6, -4.0, 1.65))
        t0 = override.get("target_start", (-1.8, 2.0, 1.2))
        t1 = override.get("target_end", (-1.8, 2.0, 1.2))
    elif move == "drone_fly":
        p0 = override.get("start_loc", (9.5, -3.0, 7.2))
        p1 = override.get("end_loc", (5.2, 6.5, 2.6))
        t0 = override.get("target_start", (-1.5, 8.0, 1.1))
        t1 = override.get("target_end", (-0.5, 11.5, 1.0))
    elif move == "orbit":
        p0 = override.get("start_loc", (6.2, 8.5, 1.6))
        p1 = override.get("end_loc", (5.4, 19.5, 1.8))
        t0 = override.get("target_start", (-0.8, 12.0, 0.9))
        t1 = override.get("target_end", (-0.8, 17.5, 0.9))
    else:  # dolly / crane / pan / whip-pan
        p0 = override.get("start_loc", (4.8, 16.5, 1.5))
        p1 = override.get("end_loc", (7.8, 13.0, 4.5))
        t0 = override.get("target_start", (-1.2, 20.0, 1.1))
        t1 = override.get("target_end", (-2.0, 19.0, 1.5))

    cam.location = tuple(p0)
    cam.data.lens = lens
    cam.keyframe_insert(data_path="location", frame=sf)
    cam.data.keyframe_insert(data_path="lens", frame=sf)
    target.location = tuple(t0)
    target.keyframe_insert(data_path="location", frame=sf)

    cam.location = tuple(p1)
    cam.data.lens = float(override.get("end_lens", lens))
    cam.keyframe_insert(data_path="location", frame=ef)
    cam.data.keyframe_insert(data_path="lens", frame=ef)
    target.location = tuple(t1)
    target.keyframe_insert(data_path="location", frame=ef)

blend_path = cfg["blend_path"]
bpy.ops.wm.save_as_mainfile(filepath=blend_path)

# Render fast Workbench preview frames (only requested range or full)
render_start = int(cfg.get("render_start", 0))
render_end = int(cfg.get("render_end", total_f - 1))
scene.frame_start = render_start
scene.frame_end = render_end
scene.render.filepath = cfg["frames_prefix"]
bpy.ops.render.render(animation=True)

# Grayscale location snapshots (switch workbench to clean studio gray lighting)
if cfg.get("grayscale_snapshots"):
    scene.display.shading.color_type = "SINGLE"
    scene.display.shading.single_color = (0.72, 0.72, 0.72)
    # Hide color proxies temporarily so only architecture/environment remains
    car.hide_render = True
    hero.hide_render = True
    for snap in cfg["grayscale_snapshots"]:
        scene.frame_set(int(snap["frame"]))
        scene.render.filepath = snap["path"]
        bpy.ops.render.render(write_still=True)
'''


def _ffmpeg_cmd() -> str:
    return "ffmpeg"


def run_blender_blockout(
    project: MagiProject,
    width: int = 540,
    height: int = 960,
    render_start: Optional[int] = None,
    render_end: Optional[int] = None,
    camera_overrides: Optional[Dict[str, dict]] = None,
    export_grayscale: bool = True,
) -> Path:
    """Build .blend, render fast Workbench preview (<60s), split integer segments, and extract grayscale location shots."""
    if project.shotlist is None:
        raise ValueError("Project shotlist must exist before running Blender blockout")

    blender_exe = os.getenv("BLENDER_EXE", DEFAULT_BLENDER_EXE)
    proj_dir = get_project_dir(project.projectId)
    block_dir = proj_dir / "blockouts"
    frames_dir = block_dir / "frames"
    block_dir.mkdir(parents=True, exist_ok=True)
    frames_dir.mkdir(parents=True, exist_ok=True)

    fps = project.shotlist.fps
    total_sec = sum(s.duration_sec for s in project.shotlist.shots)
    total_frames = total_sec * fps

    # Determine unique locations for grayscale snapshots
    seen_locs = set()
    grayscale_snapshots = []
    if export_grayscale:
        for s in project.shotlist.shots:
            if s.location_tag not in seen_locs:
                seen_locs.add(s.location_tag)
                clean = s.location_tag.lstrip("@")
                grayscale_snapshots.append(
                    {
                        "tag": s.location_tag,
                        "frame": s.start_frame,
                        "path": str(block_dir / f"{clean}_gray.png"),
                    }
                )

    shots_payload = []
    overrides = camera_overrides or {}
    for s in project.shotlist.shots:
        d = s.model_dump()
        if s.id in overrides:
            d["camera_override"] = overrides[s.id]
        shots_payload.append(d)

    assets = project.asset_map()
    car_hex = assets.get("@product").blenderColorHex if assets.get("@product") and assets.get("@product").blenderColorHex else "#00E676"
    char_hex = assets.get("@protagonist").blenderColorHex if assets.get("@protagonist") and assets.get("@protagonist").blenderColorHex else "#E63946"

    cfg = {
        "fps": fps,
        "width": width,
        "height": height,
        "total_frames": total_frames,
        "blend_path": str(block_dir / "scene.blend"),
        "frames_prefix": str(frames_dir / "frame_"),
        "shots": shots_payload,
        "car_hex": car_hex,
        "char_hex": char_hex,
        "render_start": 0 if render_start is None else render_start,
        "render_end": (total_frames - 1) if render_end is None else render_end,
        "grayscale_snapshots": grayscale_snapshots,
    }

    cfg_file = block_dir / "blockout_config.json"
    script_file = block_dir / "generate_blockout.py"
    cfg_file.write_text(json.dumps(cfg, indent=2), encoding="utf-8")
    script_file.write_text(BLENDER_GENERATOR_SCRIPT, encoding="utf-8")

    subprocess.run(
        [blender_exe, "--background", "--python", str(script_file), "--", str(cfg_file)],
        check=True,
    )

    # Encode full blockout MP4
    full_mp4 = block_dir / "blockout_full.mp4"
    subprocess.run(
        [
            _ffmpeg_cmd(),
            "-y",
            "-framerate",
            str(fps),
            "-start_number",
            "0",
            "-i",
            str(frames_dir / "frame_%04d.png"),
            "-c:v",
            "libx264",
            "-crf",
            "18",
            "-pix_fmt",
            "yuv420p",
            str(full_mp4),
        ],
        check=True,
    )

    # Auto-Splitter: slice into exact integer-second segments matching project.segments
    split_blockout_segments(project, full_mp4)
    save_project(project)
    sync_to_remotion_public(project.projectId)
    return full_mp4


def split_blockout_segments(project: MagiProject, full_mp4: Path) -> List[SegmentItem]:
    """Slice full blockout video into exact integer-second clips for MAGI."""
    block_dir = get_project_dir(project.projectId) / "blockouts"
    cur_sec = 0
    for seg in project.segments:
        if int(seg.durationSec) != seg.durationSec or seg.durationSec <= 0:
            raise ValueError(f"Segment {seg.segmentId} durationSec must be a positive integer")
        out_seg = block_dir / f"{seg.segmentId}_{seg.durationSec}s.mp4"
        subprocess.run(
            [
                _ffmpeg_cmd(),
                "-y",
                "-ss",
                str(cur_sec),
                "-t",
                str(seg.durationSec),
                "-i",
                str(full_mp4),
                "-c:v",
                "libx264",
                "-crf",
                "16",
                "-pix_fmt",
                "yuv420p",
                "-an",
                str(out_seg),
            ],
            check=True,
        )
        seg.blockoutVideoPath = str(out_seg)
        if seg.status == SegmentStatus.PENDING_BLOCKOUT:
            seg.status = SegmentStatus.BLOCKOUT_READY
        cur_sec += seg.durationSec
    return project.segments
