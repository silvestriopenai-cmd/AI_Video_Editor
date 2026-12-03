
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
