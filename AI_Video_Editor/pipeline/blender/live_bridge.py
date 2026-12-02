from __future__ import annotations

import json
import os
import bpy

CMD_FILES = [
    r"c:\Users\amore\Desktop\VideoEditor\AI_Video_Editor\projects\gorent_natale_2026\blockouts\live_command.json",
    r"c:\Users\amore\Desktop\VideoEditor\AI_Video_Editor\projects\gorent_monopoli_v2\blockouts\live_command.json",
]
_last_mtimes = {p: 0.0 for p in CMD_FILES}


def _configure_viewport(frame_start: int = 0, frame_end: int = 299, frame_current: int = 95) -> None:
    scene = bpy.context.scene
    scene.frame_start = frame_start
    scene.frame_end = frame_end
    scene.frame_set(frame_current)

    for window in bpy.context.window_manager.windows:
        for area in window.screen.areas:
            if area.type == "VIEW_3D":
                for space in area.spaces:
                    if space.type == "VIEW_3D":
                        space.region_3d.view_perspective = "CAMERA"
                        space.shading.type = "SOLID"
                        space.shading.light = "STUDIO"
                        space.shading.color_type = "MATERIAL"
                area.tag_redraw()


def _apply_payload(data: dict) -> None:
    scene = bpy.context.scene
    action = data.get("action", "patch")

    if action == "reload_blend" and data.get("filepath"):
        bpy.ops.wm.open_mainfile(filepath=data["filepath"])
        bpy.app.timers.register(
            lambda: (
                _configure_viewport(
                    int(data.get("frame_start", 0)),
                    int(data.get("frame_end", 299)),
                    int(data.get("frame_current", 95)),
                ),
                None,
            )[1],
            first_interval=0.25,
        )
        return

    if "frame_start" in data:
        scene.frame_start = int(data["frame_start"])
    if "frame_end" in data:
        scene.frame_end = int(data["frame_end"])
    if "frame_current" in data:
        scene.frame_set(int(data["frame_current"]))

    cam = bpy.data.objects.get("CAM_Director") or scene.camera
    target = bpy.data.objects.get("EMPTY_CamTarget")

    for kf in data.get("camera_keyframes", []):
        f = int(kf["frame"])
        if cam:
            if "location" in kf:
                cam.location = tuple(kf["location"])
                cam.keyframe_insert(data_path="location", frame=f)
            if "lens" in kf:
                cam.data.lens = float(kf["lens"])
                cam.data.keyframe_insert(data_path="lens", frame=f)
        if target and "target" in kf:
            target.location = tuple(kf["target"])
            target.keyframe_insert(data_path="location", frame=f)

    for okf in data.get("object_keyframes", []):
        obj = bpy.data.objects.get(okf["name"])
        if obj and "location" in okf:
            obj.location = tuple(okf["location"])
            obj.keyframe_insert(data_path="location", frame=int(okf["frame"]))

    if data.get("python_code"):
        exec(data["python_code"], {"bpy": bpy, "scene": scene})

    _configure_viewport(scene.frame_start, scene.frame_end, scene.frame_current)
    print(f"[LiveBridge] Applied live update: {action}")


def _poll_commands() -> float:
    for p in CMD_FILES:
        try:
            if os.path.exists(p):
                mt = os.path.getmtime(p)
                if mt > _last_mtimes[p]:
                    _last_mtimes[p] = mt
                    data = json.loads(open(p, encoding="utf-8").read())
                    _apply_payload(data)
        except Exception as exc:
            print(f"[LiveBridge] Error on {p}: {exc}")
    return 0.4


def register_live_bridge() -> None:
    for p in CMD_FILES:
        if os.path.exists(p):
            _last_mtimes[p] = os.path.getmtime(p)
    bpy.app.timers.register(
        lambda: (_configure_viewport(0, 299, 95), None)[1],
        first_interval=0.4,
    )
    bpy.app.timers.register(_poll_commands, first_interval=0.6, persistent=True)
    print("[LiveBridge] Watching:", CMD_FILES[0])


register_live_bridge()
