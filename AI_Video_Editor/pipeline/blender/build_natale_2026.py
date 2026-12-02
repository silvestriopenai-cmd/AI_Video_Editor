from __future__ import annotations

import json
import os
import shutil
import subprocess
from pathlib import Path

from ..core.models import (
    AssetItem,
    AssetType,
    ChunkPrompt,
    MagiProject,
    MotionGraphicOverlay,
    SegmentItem,
    SegmentStatus,
    ShotItem,
    ShotList,
)
from ..core.project_store import get_project_dir, save_project, sync_to_remotion_public

DEFAULT_BLENDER_EXE = r"C:\Program Files\Blender Foundation\Blender 5.3\blender.exe"
GORENT_PUBLIC_DIR = Path(r"C:\Users\amore\Desktop\Gorent-main\public")

BLENDER_NATALE_SCENE_SCRIPT = r'''
import json
import math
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
scene.display.shading.show_shadows = True
scene.display.shading.show_cavity = True
scene.display.shading.background_type = "WORLD"
if not scene.world:
    scene.world = bpy.data.worlds.new("NightBlueWorld")
scene.world.color = (0.04, 0.08, 0.15)

fps = int(cfg["fps"])
scene.render.fps = fps
scene.render.resolution_x = int(cfg["width"])
scene.render.resolution_y = int(cfg["height"])
scene.render.resolution_percentage = 100
scene.frame_start = 0
scene.frame_end = int(cfg["total_frames"]) - 1
scene.render.image_settings.file_format = "PNG"

def hex_rgba(hx, alpha=1.0):
    hx = hx.lstrip("#")
    return tuple(int(hx[i:i+2], 16) / 255.0 for i in (0, 2, 4)) + (alpha,)

def make_mat(name, hx, alpha=1.0):
    m = bpy.data.materials.new(name)
    m.diffuse_color = hex_rgba(hx, alpha)
    return m

# Color-coded materials per PRD Section 2.3.C
MAT_HERO = make_mat("MAT_Protagonist_Red", "#E63946")
MAT_PARTNER = make_mat("MAT_Partner_Cyan", "#38BDF8")
MAT_AGENT = make_mat("MAT_GoRentAgent_Orange", "#FF5C00")
MAT_PARENTS = make_mat("MAT_Parents_Violet", "#C084FC")
MAT_KID_GIRL = make_mat("MAT_KidGirl_Pink", "#F472B6")
MAT_KID_BOY = make_mat("MAT_KidBoy_Purple", "#A855F7")
MAT_QUEUE = make_mat("MAT_Queue_ColdGray", "#64748B")
MAT_POS_RED = make_mat("MAT_POS_AlertRed", "#EF4444")

MAT_CAR = make_mat("MAT_YarisCross_Green", "#00E676")
MAT_GLASS = make_mat("MAT_Glass_Blue", "#93C5FD", 0.45)
MAT_WHEEL = make_mat("MAT_Wheel_Dark", "#1E293B")
MAT_HEADLIGHT = make_mat("MAT_Headlight_White", "#FEF9C3")
MAT_BLINKER = make_mat("MAT_Blinker_Amber", "#F59E0B")
MAT_PROPS = make_mat("MAT_Gifts_Pacco_Gold", "#FFCE70")

MAT_TERM_FLOOR = make_mat("MAT_Terminal_Cold", "#CBD5E1")
MAT_TERM_DESK = make_mat("MAT_Desk_Slate", "#475569")
MAT_ROAD = make_mat("MAT_Road_Basolato", "#57534E")
MAT_STONE = make_mat("MAT_Monopoli_Stone", "#EFE4D2")
MAT_LUMINARIE = make_mat("MAT_Luminarie_Gold", "#F4B961")
MAT_SEA = make_mat("MAT_Adriatic_NightBlue", "#10253A")
MAT_BOAT_BLUE = make_mat("MAT_Gozzo_Blue", "#1D4ED8")
MAT_BOAT_RED = make_mat("MAT_Gozzo_TrimRed", "#DC2626")

def make_collection(name):
    col = bpy.data.collections.new(name)
    scene.collection.children.link(col)
    return col

def link_only(obj, col):
    for c in list(obj.users_collection):
        c.objects.unlink(obj)
    col.objects.link(obj)

def add_box(name, loc, scale, mat, col, parent=None, rot=(0.0, 0.0, 0.0)):
    bpy.ops.mesh.primitive_cube_add(size=1.0, location=loc, rotation=rot)
    o = bpy.context.active_object
    o.name = name
    o.scale = scale
    o.data.materials.append(mat)
    link_only(o, col)
    if parent:
        o.parent = parent
    return o

def add_person(name, loc, mat, col, rot_z=0.0, height_scale=1.0):
    root = bpy.data.objects.new(name, None)
    col.objects.link(root)
    root.location = loc
    root.rotation_euler = (0.0, 0.0, rot_z)
    s = height_scale
    bpy.ops.mesh.primitive_cylinder_add(radius=0.24 * s, depth=1.28 * s, location=(0.0, 0.0, 0.68 * s))
    torso = bpy.context.active_object
    torso.name = f"{name}_Torso"
    torso.data.materials.append(mat)
    link_only(torso, col)
    torso.parent = root
    bpy.ops.mesh.primitive_uv_sphere_add(radius=0.19 * (0.85 if s < 1.0 else 1.0), location=(0.0, 0.0, 1.56 * s))
    head = bpy.context.active_object
    head.name = f"{name}_Head"
    head.data.materials.append(mat)
    link_only(head, col)
    head.parent = root
    return root

def build_yaris_cross(prefix, loc, col, rot_z=0.0):
    """Toyota Yaris Cross Hybrid proxy (4.18m x 1.76m x 1.59m) with animatable trunk & blinkers."""
    root = bpy.data.objects.new(prefix, None)
    col.objects.link(root)
    root.location = loc
    root.rotation_euler = (0.0, 0.0, rot_z)

    add_box(f"{prefix}_Body", (0.0, 0.0, 0.58), (1.76, 4.18, 0.68), MAT_CAR, col, root)
    add_box(f"{prefix}_Cabin", (0.0, -0.18, 1.18), (1.48, 2.28, 0.58), MAT_CAR, col, root)
    add_box(f"{prefix}_Windshield", (0.0, 0.96, 1.16), (1.38, 0.08, 0.46), MAT_GLASS, col, root, rot=(math.radians(-28), 0, 0))

    # Trunk tailgate (hinged at top rear so S3 & S6 show open trunk clearly)
    trunk_pivot = bpy.data.objects.new(f"{prefix}_TrunkPivot", None)
    col.objects.link(trunk_pivot)
    trunk_pivot.location = (0.0, -2.02, 1.38)
    trunk_pivot.parent = root
    add_box(f"{prefix}_Tailgate", (0.0, -0.05, -0.38), (1.44, 0.10, 0.76), MAT_CAR, col, trunk_pivot)

    # Headlights + Blinkers
    blinkers = []
    for sx in (-0.68, 0.68):
        add_box(f"{prefix}_LED_{sx}", (sx, 2.09, 0.72), (0.28, 0.06, 0.12), MAT_HEADLIGHT, col, root)
        bl = add_box(f"{prefix}_Blinker_{sx}", (sx, 2.10, 0.56), (0.22, 0.07, 0.09), MAT_BLINKER, col, root)
        blinkers.append(bl)

    for wx in (-0.84, 0.84):
        for wy in (-1.28, 1.28):
            bpy.ops.mesh.primitive_cylinder_add(
                radius=0.35, depth=0.24, location=(wx, wy, 0.35), rotation=(0.0, math.radians(90.0), 0.0)
            )
            wh = bpy.context.active_object
            wh.name = f"{prefix}_Wheel_{wx}_{wy}"
            wh.data.materials.append(MAT_WHEEL)
            link_only(wh, col)
            wh.parent = root

    return root, trunk_pivot, blinkers

# ==============================================================================
# ZONA 1 (X = -80): CHUNK 1 (f000-299) — TERMINAL ARRIVI BARI BRI & GATE ESTERNO
# ==============================================================================
col_c1 = make_collection("CHUNK_01_Gate_Bari_BRI")
ZX1 = -80.0

# Terminal floor (inside Y < 0) + Outside Arrival Curb (Y >= 0)
add_box("BRI_Inside_Floor", (ZX1, -6.0, -0.1), (16.0, 12.0, 0.2), MAT_TERM_FLOOR, col_c1)
add_box("BRI_Outside_Road", (ZX1, 8.0, -0.12), (18.0, 16.0, 0.2), MAT_ROAD, col_c1)
add_box("BRI_Canopy_Roof", (ZX1, 2.2, 3.8), (14.0, 5.0, 0.25), MAT_TERM_DESK, col_c1)

# Generic competitor desk & queue on left inside terminal (S1: f000-074)
add_box("BRI_RentalDesk", (ZX1 - 2.6, -7.2, 0.55), (3.4, 0.9, 1.1), MAT_TERM_DESK, col_c1)
pos_box = add_box("BRI_POS_RedAlert", (ZX1 - 1.3, -4.4, 1.08), (0.22, 0.32, 0.18), MAT_POS_RED, col_c1, rot=(math.radians(35), 0, math.radians(-20)))
add_box("BRI_POS_Stand", (ZX1 - 1.3, -4.4, 0.52), (0.12, 0.12, 1.04), MAT_TERM_DESK, col_c1)

for qi, qy in enumerate([-6.2, -5.3, -4.4, -3.5]):
    add_person(f"CHAR_Queue_{qi}", (ZX1 - 2.5 + (qi % 2) * 0.22, qy, 0.0), MAT_QUEUE, col_c1, rot_z=math.pi)

# Sliding glass doors @ Y = 0 (open dynamically at frames 70 -> 104!)
door_l = add_box("BRI_SlidingDoor_L", (ZX1 - 0.85, 0.0, 1.45), (1.6, 0.08, 2.9), MAT_GLASS, col_c1)
door_r = add_box("BRI_SlidingDoor_R", (ZX1 + 0.85, 0.0, 1.45), (1.6, 0.08, 2.9), MAT_GLASS, col_c1)
add_box("BRI_Wall_L", (ZX1 - 4.6, 0.0, 1.8), (5.8, 0.25, 3.6), MAT_TERM_DESK, col_c1)
add_box("BRI_Wall_R", (ZX1 + 4.6, 0.0, 1.8), (5.8, 0.25, 3.6), MAT_TERM_DESK, col_c1)

door_l.keyframe_insert(data_path="location", frame=38)
door_r.keyframe_insert(data_path="location", frame=38)
door_l.location.x = ZX1 - 2.35
door_r.location.x = ZX1 + 2.35
door_l.keyframe_insert(data_path="location", frame=64)
door_r.keyframe_insert(data_path="location", frame=64)

# Protagonist Lorenzo, Partner Giulia, GoRent Agent & Toyota Yaris Cross outside Gate!
hero_c1 = add_person("CHAR_Lorenzo_C1", (ZX1 - 0.8, -3.9, 0.0), MAT_HERO, col_c1)
partner_c1 = add_person("CHAR_Giulia_C1", (ZX1 + 0.1, -4.2, 0.0), MAT_PARTNER, col_c1)
kid_girl_c1 = add_person("CHAR_Bimba7a_C1", (ZX1 - 0.35, -4.3, 0.0), MAT_KID_GIRL, col_c1, height_scale=0.68)
kid_boy_c1 = add_person("CHAR_Bimbo4a_C1", (ZX1 + 0.45, -4.4, 0.0), MAT_KID_BOY, col_c1, height_scale=0.54)
trolley_c1 = add_box("PROP_Trolley_C1", (ZX1 - 0.35, -3.5, 0.38), (0.42, 0.28, 0.76), MAT_PROPS, col_c1)
gift_c1 = add_box("PROP_GiftBag_C1", (ZX1 + 0.42, -4.0, 0.55), (0.32, 0.18, 0.36), MAT_PROPS, col_c1)

agent_c1 = add_person("CHAR_GoRentAgent_C1", (ZX1 + 0.9, 3.95, 0.0), MAT_AGENT, col_c1, rot_z=math.radians(150))
keys_prop = add_box("PROP_CarKeys_C1", (ZX1 + 0.72, 3.95, 1.10), (0.13, 0.07, 0.04), make_mat("MAT_Keys_Yellow", "#FFE24A"), col_c1)

car_c1, trunk_c1, blinkers_c1 = build_yaris_cross(
    "PRODUCT_YarisCross_C1", (ZX1 + 1.4, 6.8, 0.0), col_c1, rot_z=math.radians(-68)
)

# --- CHUNK 1 TIMELINE (30fps): S1 coda f0-74 | S2 whip-pan to gate f75-89 | CUT @ 3.0s (f90) -> S3b KEY CLOSE-UP f90-149 | S3c wide to trunk f150-299 ---
def kf(obj, pos, frame):
    obj.location = pos
    obj.keyframe_insert(data_path="location", frame=frame)

# (object, queue pos, threshold inside doors, curb outside doors, at-agent pos)
for obj, p_queue, p_in_door, p_out_curb, p_agent in [
    (hero_c1, (ZX1 - 0.85, -3.9, 0.0), (ZX1 - 0.35, -0.9, 0.0), (ZX1 - 0.15, 2.0, 0.0), (ZX1 - 0.05, 3.95, 0.0)),
    (partner_c1, (ZX1 - 0.05, -4.3, 0.0), (ZX1 + 0.35, -1.3, 0.0), (ZX1 + 0.45, 1.5, 0.0), (ZX1 - 0.55, 5.4, 0.0)),
    (kid_girl_c1, (ZX1 - 1.35, -3.7, 0.0), (ZX1 - 0.85, -0.7, 0.0), (ZX1 - 0.70, 2.1, 0.0), (ZX1 - 0.30, 5.0, 0.0)),
    (kid_boy_c1, (ZX1 + 0.60, -4.0, 0.0), (ZX1 + 0.85, -1.0, 0.0), (ZX1 + 0.95, 1.8, 0.0), (ZX1 + 0.15, 5.1, 0.0)),
    (trolley_c1, (ZX1 - 0.42, -3.5, 0.38), (ZX1 - 0.05, -0.7, 0.38), (ZX1 + 0.12, 2.2, 0.38), (ZX1 - 0.60, 3.2, 0.38)),
    (gift_c1, (ZX1 + 0.32, -4.1, 0.55), (ZX1 + 0.55, -1.1, 0.55), (ZX1 + 0.70, 1.7, 0.55), (ZX1 + 1.05, 2.9, 0.55)),
]:
    kf(obj, p_queue, 0)
    kf(obj, p_queue, 44)       # S1 ends @ 1.5s
    kf(obj, p_in_door, 45)     # S2 starts @ f45: stepping into the open doorway (2.5s walkout!)
    kf(obj, p_out_curb, 119)   # Smooth 2.5s walk out onto the curb
    kf(obj, p_agent, 120)      # CUT @ 4.0s (f120): key handover close-up
    kf(obj, p_agent, 179)      # End of Chunk 1 (6.0s)

# Visible hands (small spheres) so the close-up reads clearly: agent (orange) gives, Lorenzo (red) receives.
def add_hand(name, loc, mat):
    bpy.ops.mesh.primitive_uv_sphere_add(radius=0.09, location=loc)
    h = bpy.context.active_object
    h.name = name
    h.data.materials.append(mat)
    link_only(h, col_c1)
    return h

HZ = 1.10
agent_hand = add_hand("HAND_Agent_C1", (ZX1 + 0.58, 3.95, HZ), MAT_AGENT)
hero_hand = add_hand("HAND_Lorenzo_C1", (ZX1 + 0.00, 3.95, 0.90), MAT_HERO)

# Agent hand: holds the keys out, then retracts after the handover.
kf(agent_hand, (ZX1 + 0.58, 3.95, HZ), 0)
kf(agent_hand, (ZX1 + 0.58, 3.95, HZ), 136)
kf(agent_hand, (ZX1 + 0.80, 3.95, 0.95), 162)
kf(agent_hand, (ZX1 + 0.80, 3.95, 0.95), 179)

# Lorenzo hand: follows him until the cut, then rises & reaches (90-116), holds, then walks away with him.
kf(hero_hand, (ZX1 - 0.85, -3.9, 0.90), 0)
kf(hero_hand, (ZX1 - 0.85, -3.9, 0.90), 44)
kf(hero_hand, (ZX1 - 0.35, -0.9, 0.90), 45)
kf(hero_hand, (ZX1 - 0.15, 2.0, 0.90), 119)
kf(hero_hand, (ZX1 + 0.00, 3.95, 0.90), 120)
kf(hero_hand, (ZX1 + 0.30, 3.95, HZ), 146)
kf(hero_hand, (ZX1 + 0.30, 3.95, HZ), 179)

# Keys: in the agent's palm from the start -> pass across the gap (106-120) -> Lorenzo's palm -> carried to the car.
kf(keys_prop, (ZX1 + 0.58, 3.95, HZ + 0.10), 0)
kf(keys_prop, (ZX1 + 0.58, 3.95, HZ + 0.10), 136)
kf(keys_prop, (ZX1 + 0.30, 3.95, HZ + 0.10), 150)
kf(keys_prop, (ZX1 + 0.30, 3.95, HZ + 0.10), 179)

# Double blinker pulse when doors open (f75-89)
for bl in blinkers_c1:
    for f, s_val in [(54, 0.4), (62, 2.2), (72, 0.4), (80, 2.2), (92, 0.8)]:
        bl.scale = (0.22 * s_val, 0.07 * s_val, 0.09 * s_val)
        bl.keyframe_insert(data_path="scale", frame=f)

# ==============================================================================
# ZONA 2 (X = 0): CHUNK 2 (f150-449) — VICOLI MONOPOLI LUMINARIE, ABBRACCIO & PACCO
# ==============================================================================
col_c2 = make_collection("CHUNK_02_Monopoli_Luminarie_Casa")
ZX2 = 0.0

add_box("MON_Basolato_Road", (ZX2, 16.0, -0.12), (7.6, 44.0, 0.24), MAT_ROAD, col_c2)

for side_x in (-5.4, 5.4):
    for bi, by in enumerate([0.0, 8.0, 16.0, 24.0, 32.0]):
        bh = 6.8 + (bi % 2) * 1.5
        add_box(f"MON_Palazzo_{side_x}_{bi}", (ZX2 + side_x, by, bh / 2.0), (3.4, 7.4, bh), MAT_STONE, col_c2)

# Iconic Apulian Christmas Luminarie arches suspended above the street!
for ai, ay in enumerate([2.0, 8.5, 15.0, 21.5, 28.0]):
    add_box(f"MON_Luminaria_Arch_{ai}", (ZX2, ay, 4.8), (6.8, 0.18, 0.95), MAT_LUMINARIE, col_c2)
    for rx in (-2.2, 0.0, 2.2):
        bpy.ops.mesh.primitive_uv_sphere_add(radius=0.28, location=(ZX2 + rx, ay, 4.5))
        ros = bpy.context.active_object
        ros.name = f"MON_Rosone_{ai}_{rx}"
        ros.data.materials.append(MAT_LUMINARIE)
        link_only(ros, col_c2)

# Warm doorway at family home (Y = 24.5, right side)
add_box("MON_Casa_Portone_Warm", (ZX2 + 3.65, 24.5, 1.35), (0.18, 1.6, 2.7), MAT_LUMINARIE, col_c2)

car_c2, trunk_c2, _ = build_yaris_cross("PRODUCT_YarisCross_C2", (ZX2, 2.0, 0.0), col_c2, rot_z=0.0)
car_c2.location = (ZX2, 2.0, 0.0)
car_c2.keyframe_insert(data_path="location", frame=180)
car_c2.location = (ZX2 + 0.6, 21.5, 0.0)
car_c2.keyframe_insert(data_path="location", frame=300)
car_c2.keyframe_insert(data_path="location", frame=479)

# Parents & Embrace at doorway (S5: f421-525)
mamma = add_person("CHAR_Mamma_C2", (ZX2 + 3.1, 24.1, 0.0), MAT_PARENTS, col_c2, rot_z=math.radians(-110))
papa = add_person("CHAR_Papa_C2", (ZX2 + 3.2, 25.0, 0.0), MAT_PARENTS, col_c2, rot_z=math.radians(-120))
hero_c2 = add_person("CHAR_Lorenzo_C2", (ZX2 + 1.8, 23.2, 0.0), MAT_HERO, col_c2, rot_z=math.radians(45))
partner_c2 = add_person("CHAR_Giulia_C2", (ZX2 + 1.6, 22.3, 0.0), MAT_PARTNER, col_c2, rot_z=math.radians(45))
kid_girl_c2 = add_person("CHAR_Bimba7a_C2", (ZX2 + 2.2, 23.0, 0.0), MAT_KID_GIRL, col_c2, rot_z=math.radians(45), height_scale=0.68)
kid_boy_c2 = add_person("CHAR_Bimbo4a_C2", (ZX2 + 2.0, 22.5, 0.0), MAT_KID_BOY, col_c2, rot_z=math.radians(45), height_scale=0.54)

# Keep S5 characters hidden during the 2 drone car shots (f150-269), then reveal cleanly @ f270
for p_obj in (mamma, papa, hero_c2, partner_c2, kid_girl_c2, kid_boy_c2):
    p_obj.scale = (0.001, 0.001, 0.001)
    p_obj.keyframe_insert(data_path="scale", frame=180)
    p_obj.keyframe_insert(data_path="scale", frame=299)
    p_obj.scale = (1.0, 1.0, 1.0)
    p_obj.keyframe_insert(data_path="scale", frame=300)

hero_c2.keyframe_insert(data_path="location", frame=300)
mamma.keyframe_insert(data_path="location", frame=300)
hero_c2.location = (ZX2 + 2.65, 24.0, 0.0)
mamma.location = (ZX2 + 2.95, 24.15, 0.0)
hero_c2.keyframe_insert(data_path="location", frame=370)
mamma.keyframe_insert(data_path="location", frame=370)

# Open trunk with "Pacco da giù" (parented INSIDE car_c2 rear cargo bay so it rides with the car!)
trunk_c2.rotation_euler = (0.0, 0.0, 0.0)
trunk_c2.keyframe_insert(data_path="rotation_euler", frame=400)
trunk_c2.rotation_euler = (math.radians(-72), 0.0, 0.0)
trunk_c2.keyframe_insert(data_path="rotation_euler", frame=410)

pacco_box = add_box("PROP_PaccoDaGiu_Crate", (0.0, -1.55, 0.86), (0.62, 0.46, 0.30), MAT_PROPS, col_c2, parent=car_c2)
olio_tin = add_box("PROP_LattaOlioPugliese", (-0.20, -1.55, 1.10), (0.18, 0.18, 0.32), MAT_AGENT, col_c2, parent=car_c2)

# ==============================================================================
# ZONA 3 (X = +80): CHUNK 3 (f450-749) — PORTO VECCHIO MONOPOLI HERO & END-CARD
# ==============================================================================
col_c3 = make_collection("CHUNK_03_Porto_Vecchio_Hero")
ZX3 = 80.0

add_box("PORTO_Quay_Stone", (ZX3, 6.0, -0.15), (14.0, 28.0, 0.3), MAT_STONE, col_c3)
add_box("PORTO_Adriatic_Water", (ZX3 + 18.0, 8.0, -0.35), (26.0, 40.0, 0.1), MAT_SEA, col_c3)
add_box("PORTO_Bastion_OldTown", (ZX3 - 6.5, 15.0, 3.8), (5.0, 22.0, 7.6), MAT_STONE, col_c3)

# Traditional Monopoli blue & red Gozzi boats floating in harbor
for gi, gy in enumerate([6.5, 11.5, 16.5]):
    boat = add_box(f"PORTO_Gozzo_{gi}", (ZX3 + 9.2 + (gi % 2) * 1.4, gy, -0.12), (1.35, 3.6, 0.48), MAT_BOAT_BLUE, col_c3, rot=(0, 0, math.radians(12)))
    add_box(f"PORTO_GozzoRed_{gi}", (ZX3 + 9.2 + (gi % 2) * 1.4, gy, 0.16), (1.38, 3.64, 0.09), MAT_BOAT_RED, col_c3, rot=(0, 0, math.radians(12)))

# Warm harbor lamps & luminarie glow
for li, ly in enumerate([2.0, 8.0, 14.0, 20.0]):
    bpy.ops.mesh.primitive_uv_sphere_add(radius=0.32, location=(ZX3 - 3.6, ly, 4.2))
    hl = bpy.context.active_object
    hl.name = f"PORTO_WarmLamp_{li}"
    hl.data.materials.append(MAT_LUMINARIE)
    link_only(hl, col_c3)

car_c3, _, _ = build_yaris_cross(
    "PRODUCT_YarisCross_Hero_C3", (ZX3 + 0.6, 7.5, 0.0), col_c3, rot_z=math.radians(-32)
)

# ==============================================================================
# DIRECTOR CAMERA (9:16 VERTICAL) — HARD CUTS ON SHOT BOUNDARIES, SMOOTH WITHIN
# ==============================================================================
target = bpy.data.objects.new("EMPTY_CamTarget", None)
scene.collection.objects.link(target)

bpy.ops.object.camera_add(location=(ZX1 + 0.4, -2.2, 1.55))
cam = bpy.context.active_object
cam.name = "CAM_Director"
cam.data.sensor_width = 36.0
cns = cam.constraints.new("TRACK_TO")
cns.target = target
cns.track_axis = "TRACK_NEGATIVE_Z"
cns.up_axis = "UP_Y"
scene.camera = cam

# Exact 8-shot choreography matching PRD Section 2.4.C (verified for 9:16 full-frame vertical FOV)
SHOT_CAM_RIG = [
    # S1 (f000-044): Terminal queue + red POS alert + Family waiting -> push-in (1.5s)
    (0,   44,  20.0, (ZX1 + 1.4, -1.4, 1.70), (ZX1 + 0.8, -2.1, 1.58), (ZX1 - 1.6, -5.0, 1.10), (ZX1 - 1.3, -4.5, 1.08)),
    # S2 (f045-119): Smooth 2.5s outside gate shot: sliding doors open, ALL 4 family members walk out toward Yaris Cross & agent
    (45,  119, 19.0, (ZX1 - 3.4, 5.2, 1.70),  (ZX1 - 2.8, 6.0, 1.70),  (ZX1 + 0.0, -0.5, 1.15), (ZX1 + 0.2, 2.3, 1.12)),
    # S3b (f120-179): HARD CUT @ 4.0s (frame 120) -> CLOSE-UP on the two hands & keys handover (2.0s)
    (120, 179, 45.0, (ZX1 + 0.44, 2.40, 1.14), (ZX1 + 0.44, 2.70, 1.14), (ZX1 + 0.44, 3.95, 1.08), (ZX1 + 0.44, 3.95, 1.08)),
    # S4a (f180-239): DRONE ANGLE 1 - High aerial swoop above Monopoli alleys & luminarie (2.0s)
    (180, 239, 22.0, (ZX2 + 2.4, 11.5, 7.2),  (ZX2 + 1.8, 16.0, 4.8),  (ZX2 + 0.1, 2.2, 0.9),   (ZX2 + 0.3, 11.5, 0.9)),
    # S4b (f240-299): DRONE ANGLE 2 - Fast low rear-left 3/4 chase behind Yaris Cross arriving home (2.0s)
    (240, 299, 24.0, (ZX2 - 2.3, 6.2, 2.6),   (ZX2 - 2.0, 16.5, 1.7),  (ZX2 + 0.3, 11.8, 0.9),  (ZX2 + 0.6, 21.5, 1.0)),
    # S5 (f300-404): Warm embrace outside illuminated Monopoli stone doorway with Yaris Cross parked beside
    (300, 404, 26.0, (ZX2 - 2.8, 19.2, 1.60), (ZX2 - 2.0, 20.4, 1.58), (ZX2 + 2.4, 23.8, 1.32), (ZX2 + 2.7, 24.1, 1.36)),
    # S6 (f405-479): Clear high-angle close-up into open Yaris Cross trunk showing "pacco da giù" crate & olive oil tin
    (405, 479, 24.0, (ZX2 + 0.6, 17.2, 2.15), (ZX2 + 0.6, 17.9, 1.88), (ZX2 + 0.6, 19.9, 0.92), (ZX2 + 0.6, 19.9, 0.98)),
    # S7 (f480-644): Wide regal 3/4 Hero Orbit at Porto Vecchio showing ENTIRE Yaris Cross + Bastion + Blue Gozzi boats on Adriatic
    (480, 644, 20.0, (ZX3 + 5.8, -0.4, 1.65), (ZX3 + 4.8, 1.8, 1.72),  (ZX3 + 1.2, 8.2, 1.45),  (ZX3 + 1.0, 8.8, 1.55)),
    # S8 (f645-779): Gentle settle at Porto Vecchio for GO!RENT official payoff C & CTA card
    (645, 779, 20.0, (ZX3 + 4.8, 1.8, 1.72),  (ZX3 + 4.2, 2.8, 1.78),  (ZX3 + 1.0, 8.8, 1.55),  (ZX3 + 0.8, 9.2, 1.65)),
]

for sf, ef, lens, c0, c1, t0, t1 in SHOT_CAM_RIG:
    cam.location = c0
    cam.data.lens = lens
    target.location = t0
    cam.keyframe_insert(data_path="location", frame=sf)
    cam.data.keyframe_insert(data_path="lens", frame=sf)
    target.keyframe_insert(data_path="location", frame=sf)

    cam.location = c1
    cam.data.lens = lens
    target.location = t1
    cam.keyframe_insert(data_path="location", frame=ef)
    cam.data.keyframe_insert(data_path="lens", frame=ef)
    target.keyframe_insert(data_path="location", frame=ef)

# Ensure hard instant cut between shots (no unwanted camera flying 80m across zones between f299 and f300!)
for obj_anim in (cam, cam.data, target):
    ad = obj_anim.animation_data
    if ad and ad.action:
        # Compatible across Blender 4.x and Blender 5.x slotted actions
        fcurves = getattr(ad.action, "fcurves", None)
        if fcurves is None and hasattr(ad.action, "layers"):
            fcurves = []
            for layer in ad.action.layers:
                for strip in layer.strips:
                    for cb in getattr(strip, "channelbags", []):
                        fcurves.extend(cb.fcurves)
        for fc in fcurves or []:
            kps = fc.keyframe_points
            for i, kp in enumerate(kps):
                # Odd index = end of a shot -> CONSTANT hold across the 1-frame cut to next shot!
                if i % 2 == 1:
                    kp.interpolation = "CONSTANT"
                else:
                    kp.interpolation = "BEZIER"

# Add Timeline Markers so in Blender GUI the user sees every Shot & Chunk label immediately!
MARKERS = [
    (0,   "C1_S1_Coda_POS"),
    (45,  "C1_S2_Uscita_Famiglia_2_5s"),
    (120, "C1_S3b_PRIMO_PIANO_Chiavi"),
    (180, "C2_S4a_Drone_Alto"),
    (240, "C2_S4b_Drone_Chase"),
    (300, "C2_S5_Abbraccio_Casa"),
    (405, "C2_S6_Pacco_Da_Giu"),
    (480, "C3_S7_Hero_Porto_Vecchio"),
    (645, "C3_S8_Payoff_CTA"),
]
for mf, mname in MARKERS:
    scene.timeline_markers.new(name=mname, frame=mf)

# Focus initial viewport on Chunk 1 (frames 0-299) so user opens straight onto Scena 1!
scene.frame_current = 95
bpy.ops.wm.save_as_mainfile(filepath=cfg["blend_path"])

if cfg.get("do_render", True):
    scene.frame_start = int(cfg.get("render_start", 0))
    scene.frame_end = int(cfg.get("render_end", int(cfg["total_frames"]) - 1))
    scene.render.filepath = cfg["frames_prefix"]
    bpy.ops.render.render(animation=True)
'''


def build_gorent_natale_2026_blockout() -> MagiProject:
    """Create the approved PRD project `gorent_natale_2026` & render 0-credit Blender 5.3 blockout."""
    project_id = "gorent_natale_2026"
    proj_dir = get_project_dir(project_id)
    assets_dir = proj_dir / "assets"
    block_dir = proj_dir / "blockouts"
    frames_dir = block_dir / "frames"
    assets_dir.mkdir(parents=True, exist_ok=True)
    block_dir.mkdir(parents=True, exist_ok=True)
    frames_dir.mkdir(parents=True, exist_ok=True)

    # Copy real official GO!RENT Yaris Cross photo & logo at 0 credits
    yaris_dst = assets_dir / "toyotayariscross.webp"
    logo_dst = assets_dir / "gorent-official-logo.png"
    if (GORENT_PUBLIC_DIR / "toyotayariscross.webp").exists():
        shutil.copyfile(GORENT_PUBLIC_DIR / "toyotayariscross.webp", yaris_dst)
    if (GORENT_PUBLIC_DIR / "gorent-official-logo.png").exists():
        shutil.copyfile(GORENT_PUBLIC_DIR / "gorent-official-logo.png", logo_dst)

    fps = 30
    shots = [
        ShotItem(
            id="S1_coda_pos",
            start_frame=0,
            end_frame=53,
            duration_sec=3,
            camera_move="dolly",
            lens_mm=24,
            location_tag="@bari_terminal_desk",
            character_tags=["@protagonist", "@partner"],
            product_tags=[],
            action_description="Coda immobile al desk interno aeroporto Bari con luce fredda 6200K e POS rosso che blocca 1500 euro.",
        ),
        ShotItem(
            id="S2_gate_arrivi",
            start_frame=54,
            end_frame=89,
            duration_sec=1,
            camera_move="whip-pan",
            lens_mm=22,
            location_tag="@bari_gate_esterno",
            character_tags=["@protagonist", "@partner"],
            product_tags=["@hero_car"],
            action_description="Stacco rapido sulle porte scorrevoli di Bari Arrivi che si aprono verso l'esterno.",
        ),
        ShotItem(
            id="S3b_primo_piano_chiavi",
            start_frame=90,
            end_frame=149,
            duration_sec=2,
            camera_move="dolly",
            lens_mm=45,
            location_tag="@bari_gate_esterno",
            character_tags=["@protagonist", "@gorent_agent"],
            product_tags=[],
            action_description="CUT ESATTO A 3.0s — PRIMO PIANO sulle mani: le chiavi passano dalla mano dell'operatore GO!RENT a quella di Lorenzo.",
        ),
        ShotItem(
            id="S4_monopoli_luminarie",
            start_frame=150,
            end_frame=269,
            duration_sec=4,
            camera_move="dolly",
            lens_mm=24,
            location_tag="@monopoli_luminarie",
            character_tags=["@protagonist", "@partner"],
            product_tags=["@hero_car"],
            action_description="La Toyota Yaris Cross Hybrid scorre sul basolato lucido dei vicoli bianchi di Monopoli sotto gli archi di luminarie natalizie dorate.",
        ),
        ShotItem(
            id="S5_abbraccio_casa",
            start_frame=270,
            end_frame=374,
            duration_sec=4,
            camera_move="pan",
            lens_mm=50,
            location_tag="@monopoli_luminarie",
            character_tags=["@protagonist", "@partner", "@parents"],
            product_tags=["@hero_car"],
            action_description="Arrivo sotto il portone illuminato a festa in pietra viva e abbraccio caloroso con i genitori.",
        ),
        ShotItem(
            id="S6_pacco_da_giu",
            start_frame=375,
            end_frame=449,
            duration_sec=2,
            camera_move="dolly",
            lens_mm=35,
            location_tag="@monopoli_luminarie",
            character_tags=["@protagonist"],
            product_tags=["@hero_car"],
            action_description="Dettaglio del bagagliaio aperto della Yaris Cross dove entra il pacco da giù con latta d'olio pugliese, taralli e cartellate.",
        ),
        ShotItem(
            id="S7_hero_porto_vecchio",
            start_frame=450,
            end_frame=614,
            duration_sec=6,
            camera_move="orbit",
            lens_mm=35,
            location_tag="@monopoli_porto_vecchio",
            character_tags=[],
            product_tags=["@hero_car"],
            action_description="Hero shot 3/4 basso della Toyota Yaris Cross Hybrid al Porto Vecchio di Monopoli all'ora blu con gozzi tradizionali e luminarie riflesse.",
        ),
        ShotItem(
            id="S8_payoff_cta",
            start_frame=615,
            end_frame=749,
            duration_sec=4,
            camera_move="static",
            lens_mm=35,
            location_tag="@monopoli_porto_vecchio",
            character_tags=[],
            product_tags=["@hero_car"],
            action_description="Inquadratura morbida finale su Porto Vecchio per Payoff C ufficiale: Bentornato giù. Fuori dal gate c'è già GO!RENT.",
        ),
    ]

    project = MagiProject(
        projectId=project_id,
        title="GO!RENT Natale 2026-27 — Toyota Yaris Cross Hybrid (30s Master)",
        fps=fps,
        aspectRatio="9:16",
        brief="Spot natalizio 9:16 approvato da PRD: Bentornato giù. Fuori dal gate c'è già GO!RENT. Zero crediti spesi in fase Blender blockout.",
        assets=[
            AssetItem(tag="@hero_car", type=AssetType.PRODUCT, filePath=str(yaris_dst), blenderColorHex="#00E676", approved=True),
            AssetItem(tag="@protagonist", type=AssetType.CHARACTER, filePath="", blenderColorHex="#E63946", approved=False),
            AssetItem(tag="@partner", type=AssetType.CHARACTER, filePath="", blenderColorHex="#38BDF8", approved=False),
            AssetItem(tag="@gorent_agent", type=AssetType.CHARACTER, filePath="", blenderColorHex="#FF5C00", approved=False),
            AssetItem(tag="@parents", type=AssetType.CHARACTER, filePath="", blenderColorHex="#C084FC", approved=False),
            AssetItem(tag="@kid_girl", type=AssetType.CHARACTER, filePath="", blenderColorHex="#F472B6", approved=False),
            AssetItem(tag="@kid_boy", type=AssetType.CHARACTER, filePath="", blenderColorHex="#A855F7", approved=False),
            AssetItem(tag="@bari_terminal_desk", type=AssetType.LOCATION, filePath="", blenderColorHex="#CBD5E1", approved=False),
            AssetItem(tag="@bari_gate_esterno", type=AssetType.LOCATION, filePath="", blenderColorHex="#475569", approved=False),
            AssetItem(tag="@monopoli_luminarie", type=AssetType.LOCATION, filePath="", blenderColorHex="#EFE4D2", approved=False),
            AssetItem(tag="@monopoli_porto_vecchio", type=AssetType.LOCATION, filePath="", blenderColorHex="#10253A", approved=False),
        ],
        shotlist=ShotList(
            projectId=project_id,
            brief="Master A 30s (3 chunk interi da 10s per magi_2)",
            fps=fps,
            aspectRatio="9:16",
            targetDurationSec=26,
            shots=shots,
        ),
        segments=[
            SegmentItem(
                segmentId="chunk_01_gate_bari",
                durationSec=6,
                status=SegmentStatus.PENDING_BLOCKOUT,
                chunks=[
                    ChunkPrompt(startSec=0, endSec=2, prompt="Inside Bari airport arrivals terminal at night under cold fluorescent lights: tired Italian family (@protagonist father, @partner mother, pink-coded @kid_girl 7-year-old blonde girl, purple-coded @kid_boy smaller 4-year-old dark-haired boy) waiting in slow rental-desk queue beside glowing red POS terminal alert."),
                    ChunkPrompt(startSec=2, endSec=4, prompt="Outside Bari airport sliding glass doors at blue hour: glass doors slide wide open and the entire family of four (@protagonist father, @partner mother, 7-year-old blonde @kid_girl, smaller dark-haired @kid_boy) walks smoothly outside together toward smiling @gorent_agent in orange jacket beside @hero_car Toyota Yaris Cross Hybrid."),
                    ChunkPrompt(startSec=4, endSec=6, prompt="Hard cut at 4.0s to crisp close-up on the two hands: @gorent_agent hand places car keys smoothly into @protagonist hand with warm evening streetlamps and soft SUV bokeh behind, no credit card, no paperwork."),
                ],
            ),
            SegmentItem(
                segmentId="chunk_02_monopoli_casa",
                durationSec=10,
                status=SegmentStatus.PENDING_BLOCKOUT,
                chunks=[
                    ChunkPrompt(startSec=0, endSec=4, prompt="@hero_car Toyota Yaris Cross Hybrid glides through @monopoli_luminarie white stone alleys beneath glowing golden Apulian Christmas luminarie arches, warm reflections on wet stone."),
                    ChunkPrompt(startSec=4, endSec=8, prompt="Warm emotional embrace outside illuminated Monopoli stone doorway as @parents welcome @protagonist, @partner, 7-year-old blonde @kid_girl and smaller dark-haired @kid_boy home for Christmas."),
                    ChunkPrompt(startSec=8, endSec=10, prompt="Overhead close-up of open @hero_car trunk holding suitcase alongside wooden crate with Apulian olive oil tin, taralli and Christmas cartellate."),
                ],
            ),
            SegmentItem(
                segmentId="chunk_03_porto_hero",
                durationSec=10,
                status=SegmentStatus.PENDING_BLOCKOUT,
                chunks=[
                    ChunkPrompt(startSec=0, endSec=6, prompt="Low 3/4 cinematic hero orbit of @hero_car Toyota Yaris Cross Hybrid parked at @monopoli_porto_vecchio at blue hour with traditional blue gozzi boats and golden Christmas lights."),
                    ChunkPrompt(startSec=6, endSec=10, prompt="Gentle camera settle on @hero_car at @monopoli_porto_vecchio with soft golden bokeh lights in upper frame."),
                ],
            ),
        ],
        overlays=[
            MotionGraphicOverlay(id="ov_hook", startSec=0.1, durationSec=2.4, kind="hook_alert", headline="SCENDI GIÙ A NATALE?", subline="Blocco cauzione: 1.500€?!", accentColor="#EF4444"),
            MotionGraphicOverlay(id="ov_gate", startSec=2.6, durationSec=3.4, kind="location_tag", headline="ZERO CODA AL DESK", subline="Consegna diretta fuori dal gate", accentColor="#FF5C00"),
            MotionGraphicOverlay(id="ov_zero", startSec=6.0, durationSec=4.0, kind="benefit_pills", headline="0€ CAUZIONE BLOCCATA", subline="Nessuna carta di credito · Paghi al ritiro", accentColor="#FF5C00"),
            MotionGraphicOverlay(id="ov_monopoli", startSec=10.2, durationSec=3.8, kind="location_tag", headline="LA TUA LIBERTÀ A CASA", subline="Monopoli · Bari · Brindisi", accentColor="#F4B961"),
            MotionGraphicOverlay(id="ov_yaris", startSec=17.5, durationSec=2.5, kind="benefit_pills", headline="Toyota Yaris Cross Hybrid", subline="Full Kasko & Km Illimitati", accentColor="#00E676"),
            MotionGraphicOverlay(id="ov_proof", startSec=20.2, durationSec=5.2, kind="benefit_pills", headline="0€ Cauzione · No Carta Credito", subline="0€ Anticipo Online · ★★★★★ Recensioni Verificate", accentColor="#FF5C00"),
            MotionGraphicOverlay(id="ov_cta", startSec=25.5, durationSec=4.5, kind="cta_card", headline="Bentornato giù. Fuori dal gate c'è già GO!RENT.", subline="gorentgo.it · WhatsApp 340 184 9414", accentColor="#FF5C00"),
        ],
        totalCreditsSpent=0.0,
    )

    blend_path = block_dir / "scene.blend"
    cfg = {
        "fps": fps,
        "width": 540,
        "height": 960,
        "total_frames": 780,
        "blend_path": str(blend_path),
        "frames_prefix": str(frames_dir / "frame_"),
        "do_render": True,
    }

    cfg_file = block_dir / "blockout_config.json"
    script_file = block_dir / "generate_natale_blockout.py"
    cfg_file.write_text(json.dumps(cfg, indent=2), encoding="utf-8")
    script_file.write_text(BLENDER_NATALE_SCENE_SCRIPT, encoding="utf-8")

    blender_exe = os.getenv("BLENDER_EXE", DEFAULT_BLENDER_EXE)
    subprocess.run([blender_exe, "--background", "--python", str(script_file), "--", str(cfg_file)], check=True)

    full_mp4 = block_dir / "blockout_full.mp4"
    subprocess.run(
        [
            "ffmpeg", "-y",
            "-framerate", str(fps),
            "-start_number", "0",
            "-i", str(frames_dir / "frame_%04d.png"),
            "-c:v", "libx264", "-crf", "18", "-pix_fmt", "yuv420p",
            str(full_mp4),
        ],
        check=True,
    )

    # Slice exact 10s integer segments for Chunk 1, Chunk 2, Chunk 3
    cur_sec = 0
    for seg in project.segments:
        out_seg = block_dir / f"{seg.segmentId}_{seg.durationSec}s.mp4"
        subprocess.run(
            [
                "ffmpeg", "-y",
                "-ss", str(cur_sec),
                "-t", str(seg.durationSec),
                "-i", str(full_mp4),
                "-c:v", "libx264", "-crf", "16", "-pix_fmt", "yuv420p", "-an",
                str(out_seg),
            ],
            check=True,
        )
        seg.blockoutVideoPath = str(out_seg)
        seg.status = SegmentStatus.BLOCKOUT_READY
        cur_sec += seg.durationSec

    save_project(project)
    sync_to_remotion_public(project_id)
    return project


if __name__ == "__main__":
    p = build_gorent_natale_2026_blockout()
    print(f"OK: {p.projectId} built with {len(p.segments)} integer segments. Credits spent: {p.totalCreditsSpent}")
