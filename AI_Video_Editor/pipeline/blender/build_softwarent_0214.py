r"""
Blender 5.3.0 headless builder & renderer for SoftwaRent Idea 2 ("Ore 02:14").

Usage:
  & "C:\Program Files\Blender Foundation\Blender 5.3\blender.exe" --background --python build_softwarent_0214.py -- --render-stills
  & "C:\Program Files\Blender Foundation\Blender 5.3\blender.exe" --background --python build_softwarent_0214.py -- --render-all
"""
from __future__ import annotations

import argparse
import math
import sys
from pathlib import Path

import bpy
from mathutils import Euler, Vector

PROJECT_DIR = Path(r"c:\Users\amore\Desktop\VideoEditor\AI_Video_Editor\projects\softwarent_0214")
BLEND_OUT = PROJECT_DIR / "softwarent_0214.blend"
STILLS_DIR = PROJECT_DIR / "qa_stills"
FRAMES_DIR = PROJECT_DIR / "blender_frames"

TOTAL_FRAMES = 2820
FPS = 30


def clear_scene() -> None:
    bpy.ops.wm.read_factory_settings(use_empty=True)


def make_material(
    name: str,
    color: tuple[float, float, float, float],
    roughness: float = 0.45,
    metallic: float = 0.0,
    emission: tuple[float, float, float, float] | None = None,
    emission_strength: float = 0.0,
) -> bpy.types.Material:
    mat = bpy.data.materials.new(name=name)
    mat.use_nodes = True
    nodes = mat.node_tree.nodes
    bsdf = nodes.get("Principled BSDF")
    if bsdf:
        bsdf.inputs["Base Color"].default_value = color
        bsdf.inputs["Roughness"].default_value = roughness
        bsdf.inputs["Metallic"].default_value = metallic
        if emission is not None and emission_strength > 0:
            if "Emission Color" in bsdf.inputs:
                bsdf.inputs["Emission Color"].default_value = emission
            if "Emission Strength" in bsdf.inputs:
                bsdf.inputs["Emission Strength"].default_value = emission_strength
    return mat


def add_bevel(obj: bpy.types.Object, width: float = 0.04, segments: int = 3) -> None:
    mod = obj.modifiers.new(name="ToyBevel", type="BEVEL")
    mod.width = width
    mod.segments = segments
    mod.limit_method = "ANGLE"
    mod.angle_limit = math.radians(30)


def shade_smooth(obj: bpy.types.Object) -> None:
    if obj.type == "MESH" and obj.data:
        for poly in obj.data.polygons:
            poly.use_smooth = True


def add_box(
    name: str,
    location: tuple[float, float, float],
    scale: tuple[float, float, float],
    mat: bpy.types.Material,
    bevel: float = 0.04,
    rotation: tuple[float, float, float] = (0.0, 0.0, 0.0),
) -> bpy.types.Object:
    bpy.ops.mesh.primitive_cube_add(size=1.0, location=location, rotation=rotation)
    obj = bpy.context.active_object
    obj.name = name
    obj.scale = scale
    bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)
    if bevel > 0:
        add_bevel(obj, width=bevel, segments=3)
    shade_smooth(obj)
    obj.data.materials.append(mat)
    return obj


def add_cylinder(
    name: str,
    location: tuple[float, float, float],
    radius: float,
    depth: float,
    mat: bpy.types.Material,
    rotation: tuple[float, float, float] = (0.0, 0.0, 0.0),
    vertices: int = 24,
) -> bpy.types.Object:
    bpy.ops.mesh.primitive_cylinder_add(
        vertices=vertices, radius=radius, depth=depth, location=location, rotation=rotation
    )
    obj = bpy.context.active_object
    obj.name = name
    shade_smooth(obj)
    obj.data.materials.append(mat)
    return obj


def add_text_3d(
    name: str,
    body: str,
    location: tuple[float, float, float],
    rotation: tuple[float, float, float],
    size: float,
    mat: bpy.types.Material,
    extrude: float = 0.02,
) -> bpy.types.Object:
    bpy.ops.object.text_add(location=location, rotation=rotation)
    obj = bpy.context.active_object
    obj.name = name
    obj.data.body = body
    obj.data.size = size
    obj.data.extrude = extrude
    obj.data.align_x = "CENTER"
    obj.data.align_y = "CENTER"
    obj.data.materials.append(mat)
    return obj


def build_stylized_car(
    name: str,
    location: tuple[float, float, float],
    yaw_deg: float,
    body_mat: bpy.types.Material,
    glass_mat: bpy.types.Material,
    wheel_mat: bpy.types.Material,
    headlight_mat: bpy.types.Material,
) -> bpy.types.Object:
    parent = bpy.data.objects.new(name, None)
    bpy.context.collection.objects.link(parent)
    parent.location = location
    parent.rotation_euler = (0.0, 0.0, math.radians(yaw_deg))

    parts: list[bpy.types.Object] = []
    # Lower chassis
    parts.append(add_box(f"{name}_Chassis", (0, 0, 0.34), (1.75, 0.92, 0.42), body_mat, bevel=0.09))
    # Cabin
    parts.append(add_box(f"{name}_Cabin", (-0.1, 0, 0.68), (0.98, 0.78, 0.36), glass_mat, bevel=0.08))
    # Roof cap
    parts.append(add_box(f"{name}_Roof", (-0.1, 0, 0.87), (0.86, 0.72, 0.07), body_mat, bevel=0.03))
    # Wheels
    for wx in (-0.52, 0.52):
        for wy in (-0.46, 0.46):
            w = add_cylinder(
                f"{name}_Wheel_{wx}_{wy}",
                (wx, wy, 0.19),
                radius=0.19,
                depth=0.14,
                mat=wheel_mat,
                rotation=(math.radians(90), 0.0, 0.0),
            )
            parts.append(w)
    # Headlights (+X front)
    for hy in (-0.28, 0.28):
        hl = add_box(f"{name}_Headlight_{hy}", (0.88, hy, 0.36), (0.06, 0.16, 0.11), headlight_mat, bevel=0.02)
        parts.append(hl)

    for p in parts:
        p.parent = parent
    return parent


def build_streetlamp(
    name: str,
    location: tuple[float, float, float],
    pole_mat: bpy.types.Material,
    bulb_mat: bpy.types.Material,
    light_energy: float = 28.0,
) -> None:
    x, y, z = location
    add_cylinder(f"{name}_Pole", (x, y, z + 1.3), 0.045, 2.6, pole_mat)
    add_box(f"{name}_Arm", (x + 0.25, y, z + 2.58), (0.55, 0.07, 0.06), pole_mat, bevel=0.015)
    add_box(f"{name}_Bulb", (x + 0.48, y, z + 2.52), (0.16, 0.12, 0.06), bulb_mat, bevel=0.02)

    bpy.ops.object.light_add(type="POINT", location=(x + 0.48, y, z + 2.40))
    light = bpy.context.active_object
    light.name = f"{name}_Light"
    light.data.energy = light_energy
    light.data.color = (1.0, 0.78, 0.48)
    light.data.shadow_soft_size = 0.25


def set_bezier(obj: bpy.types.Object) -> None:
    if not (obj.animation_data and obj.animation_data.action):
        return
    action = obj.animation_data.action
    fcurves = []
    if hasattr(action, "fcurves"):
        fcurves.extend(action.fcurves)
    elif hasattr(action, "layers"):
        for layer in action.layers:
            for strip in getattr(layer, "strips", []):
                for bag in getattr(strip, "channelbags", []):
                    fcurves.extend(getattr(bag, "fcurves", []))
    for fcurve in fcurves:
        for kp in fcurve.keyframe_points:
            kp.interpolation = "BEZIER"


def build_scene() -> None:
    clear_scene()
    scene = bpy.context.scene
    scene.frame_start = 1
    scene.frame_end = TOTAL_FRAMES
    scene.render.fps = FPS
    scene.render.resolution_x = 1080
    scene.render.resolution_y = 1920
    scene.render.resolution_percentage = 100

    # Engine setup (EEVEE Next with fallback)
    try:
        scene.render.engine = "BLENDER_EEVEE_NEXT"
        scene.eevee.taa_render_samples = 12
    except Exception:
        scene.render.engine = "BLENDER_EEVEE"

    scene.view_settings.view_transform = "AgX"
    scene.view_settings.look = "AgX - Medium High Contrast"

    # Dark studio world
    world = bpy.data.worlds.new("SoftwaRentWorld")
    scene.world = world
    world.use_nodes = True
    bg = world.node_tree.nodes.get("Background")
    if bg:
        bg.inputs["Color"].default_value = (0.012, 0.012, 0.018, 1.0)
        bg.inputs["Strength"].default_value = 0.6

    # Materials (Toy-clay + SoftwaRent Palette)
    m_base = make_material("DioramaBase", (0.06, 0.06, 0.08, 1.0), roughness=0.6)
    m_asphalt = make_material("Asphalt", (0.09, 0.095, 0.11, 1.0), roughness=0.78)
    m_sidewalk = make_material("Sidewalk", (0.24, 0.24, 0.26, 1.0), roughness=0.72)
    m_wall = make_material("OfficeWall", (0.88, 0.85, 0.79, 1.0), roughness=0.55)
    m_floor = make_material("OfficeFloor", (0.28, 0.20, 0.14, 1.0), roughness=0.45)
    m_wood = make_material("DeskWood", (0.45, 0.28, 0.16, 1.0), roughness=0.42)
    m_dark_metal = make_material("DarkMetal", (0.12, 0.12, 0.14, 1.0), roughness=0.35, metallic=0.7)
    m_orange = make_material("SoftwaRentOrange", (1.0, 0.22, 0.05, 1.0), roughness=0.30, emission=(1.0, 0.25, 0.06, 1.0), emission_strength=0.6)
    m_spark = make_material("SparkCore", (1.0, 0.18, 0.02, 1.0), roughness=0.1, emission=(1.0, 0.18, 0.02, 1.0), emission_strength=6.5)
    m_green_glow = make_material("GreenGlow", (0.08, 0.85, 0.30, 1.0), roughness=0.2, emission=(0.08, 0.88, 0.32, 1.0), emission_strength=2.4)
    m_red_glow = make_material("RedGlow", (0.95, 0.12, 0.12, 1.0), roughness=0.2, emission=(0.95, 0.12, 0.12, 1.0), emission_strength=2.4)
    m_warm_bulb = make_material("WarmBulb", (1.0, 0.82, 0.52, 1.0), roughness=0.15, emission=(1.0, 0.80, 0.45, 1.0), emission_strength=5.0)
    m_line = make_material("BayLine", (0.92, 0.90, 0.85, 1.0), roughness=0.5)
    m_car_blue = make_material("CarBlue", (0.16, 0.38, 0.72, 1.0), roughness=0.28)
    m_car_ivory = make_material("CarIvory", (0.86, 0.84, 0.80, 1.0), roughness=0.28)
    m_car_silver = make_material("CarSilver", (0.55, 0.58, 0.62, 1.0), roughness=0.26, metallic=0.2)
    m_glass = make_material("CarGlass", (0.12, 0.16, 0.22, 1.0), roughness=0.12)
    m_wheel = make_material("WheelRubber", (0.04, 0.04, 0.045, 1.0), roughness=0.85)
    m_headlight_hero = make_material("HeroHeadlight", (1.0, 0.90, 0.65, 1.0), roughness=0.1, emission=(1.0, 0.88, 0.55, 1.0), emission_strength=0.0)
    m_headlight_comp = make_material("CompHeadlight", (0.2, 0.9, 0.4, 1.0), roughness=0.1, emission=(0.2, 0.95, 0.4, 1.0), emission_strength=0.0)
    m_note_yellow = make_material("PostItYellow", (1.0, 0.85, 0.22, 1.0), roughness=0.6)
    m_coffee = make_material("CoffeeCup", (0.95, 0.94, 0.92, 1.0), roughness=0.25)

    # 1. Floating Diorama Island Base
    add_box("Base_Slab", (0.0, 0.0, -0.35), (12.0, 10.0, 0.70), m_base, bevel=0.18)
    add_box("Base_Rim_Orange", (0.0, 0.0, -0.68), (12.15, 10.15, 0.08), m_orange, bevel=0.02)
    # Parking lot asphalt (front/right)
    add_box("Parking_Asphalt", (0.0, 0.6, 0.02), (11.2, 8.8, 0.06), m_asphalt, bevel=0.02)
    # Sidewalk in front of office
    add_box("Office_Sidewalk", (-2.6, -2.1, 0.08), (4.8, 3.6, 0.14), m_sidewalk, bevel=0.04)

    # Parking bay lines (3 bays on right/front lot)
    for by in (-1.2, 0.5, 2.2, 3.9):
        add_box(f"BayLine_{by}", (2.4, by, 0.055), (2.3, 0.06, 0.015), m_line, bevel=0.0)

    # 2. Cutaway Rental Office (back-left quadrant)
    add_box("Office_Floor", (-2.6, -2.1, 0.17), (4.2, 3.1, 0.06), m_floor, bevel=0.02)
    # Back wall & left wall only (cutaway front & right so camera sees inside!)
    add_box("Office_BackWall", (-2.6, -3.55, 1.45), (4.2, 0.22, 2.55), m_wall, bevel=0.04)
    add_box("Office_LeftWall", (-4.6, -2.1, 1.45), (0.22, 3.1, 2.55), m_wall, bevel=0.04)
    # Roof overhang strip with SoftwaRent sign
    add_box("Office_Header", (-2.6, -0.65, 2.65), (4.2, 0.25, 0.35), m_dark_metal, bevel=0.04)
    add_text_3d(
        "Office_Sign_Text",
        "SOFTWARENT",
        (-2.6, -0.50, 2.65),
        (math.radians(90), 0.0, math.radians(180)),
        0.26,
        m_orange,
        extrude=0.02,
    )

    # Desk + Chair
    add_box("Desk_Top", (-2.6, -2.2, 0.88), (2.2, 1.0, 0.08), m_wood, bevel=0.03)
    for lx in (-3.55, -1.65):
        for ly in (-2.6, -1.8):
            add_box(f"Desk_Leg_{lx}_{ly}", (lx, ly, 0.52), (0.09, 0.09, 0.70), m_dark_metal, bevel=0.015)

    # Monitor on desk
    add_box("Monitor_Stand", (-2.9, -2.4, 0.96), (0.28, 0.22, 0.08), m_dark_metal, bevel=0.02)
    add_box("Monitor_Frame", (-2.9, -2.4, 1.35), (0.95, 0.08, 0.58), m_dark_metal, bevel=0.03)
    monitor_screen = add_box("Monitor_Screen", (-2.9, -2.35, 1.35), (0.86, 0.03, 0.49), m_red_glow, bevel=0.01)

    # Smartphone on desk
    phone_body = add_box("Phone_Body", (-2.05, -2.05, 0.95), (0.22, 0.38, 0.035), m_dark_metal, bevel=0.015, rotation=(0, 0, math.radians(-18)))
    phone_screen = add_box("Phone_Screen", (-2.05, -2.05, 0.972), (0.19, 0.33, 0.01), m_green_glow, bevel=0.005, rotation=(0, 0, math.radians(-18)))

    # Hero Flip Clock on back wall/shelf ("02:14" -> "08:00")
    add_box("Clock_Body", (-2.15, -3.28, 1.95), (1.35, 0.18, 0.58), m_dark_metal, bevel=0.05)
    clock_0214 = add_text_3d(
        "Clock_Text_0214",
        "02:14",
        (-2.15, -3.17, 1.95),
        (math.radians(90), 0.0, math.radians(180)),
        0.34,
        m_orange,
        extrude=0.02,
    )
    clock_0800 = add_text_3d(
        "Clock_Text_0800",
        "08:00",
        (-2.15, -3.17, 1.95),
        (math.radians(90), 0.0, math.radians(180)),
        0.34,
        m_green_glow,
        extrude=0.02,
    )

    # Clock visibility switch at frame 2090 ("Alle 8 Kevin apre il telefono")
    clock_0214.hide_render = False
    clock_0214.keyframe_insert(data_path="hide_render", frame=1)
    clock_0214.hide_render = True
    clock_0214.keyframe_insert(data_path="hide_render", frame=2090)

    clock_0800.hide_render = True
    clock_0800.keyframe_insert(data_path="hide_render", frame=1)
    clock_0800.hide_render = False
    clock_0800.keyframe_insert(data_path="hide_render", frame=2090)

    # Chaos Post-its on desk (appear during Loop aperto 1: frames 960-1470)
    postits: list[bpy.types.Object] = []
    for idx, (px, py, rot) in enumerate([(-2.5, -1.9, 12), (-2.35, -2.2, -25), (-2.65, -2.1, 34), (-2.2, -1.85, -8)]):
        pi = add_box(f"PostIt_{idx}", (px, py, 0.935 + idx * 0.004), (0.18, 0.18, 0.01), m_note_yellow, bevel=0.002, rotation=(0, 0, math.radians(rot)))
        pi.scale = (0.001, 0.001, 0.001)
        pi.keyframe_insert(data_path="scale", frame=950)
        pi.scale = (1.0, 1.0, 1.0)
        pi.keyframe_insert(data_path="scale", frame=1020)
        pi.keyframe_insert(data_path="scale", frame=1440)
        pi.scale = (0.001, 0.001, 0.001)
        pi.keyframe_insert(data_path="scale", frame=1510)
        set_bezier(pi)
        postits.append(pi)

    # Coffee Cup (pops in at dawn frame 2100)
    cup = add_cylinder("Coffee_Cup", (-1.75, -2.35, 1.01), 0.075, 0.16, m_coffee)
    cup.scale = (0.001, 0.001, 0.001)
    cup.keyframe_insert(data_path="scale", frame=2085)
    cup.scale = (1.0, 1.0, 1.0)
    cup.keyframe_insert(data_path="scale", frame=2130)
    set_bezier(cup)

    # 3. Fleet Cars on Parking Lot
    car_hero = build_stylized_car("Car_Hero", (2.4, -0.35, 0.05), 180.0, m_car_ivory, m_glass, m_wheel, m_headlight_hero)
    build_stylized_car("Car_Fleet_2", (2.4, 1.35, 0.05), 180.0, m_car_blue, m_glass, m_wheel, m_glass)
    build_stylized_car("Car_Fleet_3", (2.4, 3.05, 0.05), 180.0, m_car_silver, m_glass, m_wheel, m_glass)

    # Competitor car across the street (lights up green at frame 840-960)
    build_stylized_car("Car_Competitor", (-3.2, 2.8, 0.05), 0.0, m_car_silver, m_glass, m_wheel, m_headlight_comp)

    # Streetlamps
    build_streetlamp("Lamp_1", (0.5, -1.4, 0.05), m_dark_metal, m_warm_bulb, 55.0)
    build_streetlamp("Lamp_2", (0.5, 2.5, 0.05), m_dark_metal, m_warm_bulb, 55.0)

    # Office interior warm desk light
    bpy.ops.object.light_add(type="POINT", location=(-2.4, -2.1, 2.15))
    office_light = bpy.context.active_object
    office_light.name = "Office_Interior_Light"
    office_light.data.energy = 50.0
    office_light.data.color = (1.0, 0.82, 0.60)
    office_light.data.shadow_soft_size = 0.4

    # 4. Night -> Dawn Key Light & Rim Light
    bpy.ops.object.light_add(type="AREA", location=(8.0, -7.0, 10.0))
    key_light = bpy.context.active_object
    key_light.name = "Key_Sky_Light"
    key_light.data.size = 8.0
    key_light.rotation_euler = (math.radians(48), math.radians(15), math.radians(40))
    # Night phase
    key_light.data.color = (0.38, 0.54, 0.96)
    key_light.data.energy = 210.0
    key_light.data.keyframe_insert(data_path="color", frame=1)
    key_light.data.keyframe_insert(data_path="energy", frame=1)
    key_light.data.keyframe_insert(data_path="color", frame=2070)
    key_light.data.keyframe_insert(data_path="energy", frame=2070)
    # Dawn phase ("Alle 8 Kevin apre il telefono")
    key_light.data.color = (1.0, 0.84, 0.62)
    key_light.data.energy = 520.0
    key_light.data.keyframe_insert(data_path="color", frame=2190)
    key_light.data.keyframe_insert(data_path="energy", frame=2190)
    set_bezier(key_light)

    bpy.ops.object.light_add(type="AREA", location=(-9.0, 8.0, 7.0))
    rim_light = bpy.context.active_object
    rim_light.name = "Rim_Light"
    rim_light.data.size = 7.0
    rim_light.data.energy = 260.0
    rim_light.data.color = (0.55, 0.72, 1.0)
    rim_light.rotation_euler = (math.radians(52), 0.0, math.radians(-135))

    # 5. Dynamic Emissive Cues (Phone vibrate, Competitor green, Monitor Red->Green, Hero Headlights)
    # Monitor turns green when Spark hits it at frame 1650
    bsdf_mon = m_red_glow.node_tree.nodes.get("Principled BSDF")
    if bsdf_mon:
        bsdf_mon.inputs["Base Color"].default_value = (0.95, 0.16, 0.16, 1.0)
        bsdf_mon.inputs["Emission Color"].default_value = (0.95, 0.16, 0.16, 1.0)
        bsdf_mon.inputs["Base Color"].keyframe_insert(data_path="default_value", frame=1600)
        bsdf_mon.inputs["Emission Color"].keyframe_insert(data_path="default_value", frame=1600)
        bsdf_mon.inputs["Base Color"].default_value = (0.10, 0.88, 0.34, 1.0)
        bsdf_mon.inputs["Emission Color"].default_value = (0.10, 0.88, 0.34, 1.0)
        bsdf_mon.inputs["Base Color"].keyframe_insert(data_path="default_value", frame=1660)
        bsdf_mon.inputs["Emission Color"].keyframe_insert(data_path="default_value", frame=1660)

    # Competitor headlights glow green at frame 850-980
    bsdf_comp = m_headlight_comp.node_tree.nodes.get("Principled BSDF")
    if bsdf_comp:
        bsdf_comp.inputs["Emission Strength"].default_value = 0.0
        bsdf_comp.inputs["Emission Strength"].keyframe_insert(data_path="default_value", frame=830)
        bsdf_comp.inputs["Emission Strength"].default_value = 10.0
        bsdf_comp.inputs["Emission Strength"].keyframe_insert(data_path="default_value", frame=890)
        bsdf_comp.inputs["Emission Strength"].default_value = 2.0
        bsdf_comp.inputs["Emission Strength"].keyframe_insert(data_path="default_value", frame=1100)

    # Hero car headlights turn on when Spark arrives at frame 1760
    bsdf_hero = m_headlight_hero.node_tree.nodes.get("Principled BSDF")
    if bsdf_hero:
        bsdf_hero.inputs["Emission Strength"].default_value = 0.0
        bsdf_hero.inputs["Emission Strength"].keyframe_insert(data_path="default_value", frame=1720)
        bsdf_hero.inputs["Emission Strength"].default_value = 12.0
        bsdf_hero.inputs["Emission Strength"].keyframe_insert(data_path="default_value", frame=1780)

    # 6. SoftwaRent Automation Spark (Orb + Point Light)
    bpy.ops.mesh.primitive_uv_sphere_add(radius=0.075, location=(-6.5, -4.0, 3.2))
    spark = bpy.context.active_object
    spark.name = "SoftwaRent_Spark"
    shade_smooth(spark)
    spark.data.materials.append(m_spark)

    bpy.ops.object.light_add(type="POINT", location=(0, 0, 0))
    spark_light = bpy.context.active_object
    spark_light.name = "Spark_PointLight"
    spark_light.data.color = (1.0, 0.28, 0.04)
    spark_light.data.energy = 65.0
    spark_light.parent = spark

    spark_path = [
        (1, (-7.0, -4.0, 3.5), (0.01, 0.01, 0.01)),
        (1460, (-7.0, -4.0, 3.5), (0.01, 0.01, 0.01)),
        (1520, (-2.05, -2.05, 1.32), (1.0, 1.0, 1.0)),   # Touches phone
        (1650, (-2.65, -2.10, 1.62), (1.1, 1.1, 1.1)),   # Hovers beside monitor (unobstructed)
        (1780, (1.20, -0.35, 1.25), (1.1, 1.1, 1.1)),     # Flies to hero car
        (1950, (2.40, 1.35, 1.65), (1.0, 1.0, 1.0)),      # Orbits fleet
        (2150, (-1.40, -1.85, 1.55), (0.75, 0.75, 0.75)), # Dawn office hover (clear of 08:00 clock)
        (2500, (0.0, 0.0, 3.2), (1.2, 1.2, 1.2)),         # Hero pullback center
        (2820, (0.0, 0.0, 3.2), (0.01, 0.01, 0.01)),      # Clean exit for loop
    ]
    for f, loc, sc in spark_path:
        spark.location = loc
        spark.scale = sc
        spark.keyframe_insert(data_path="location", frame=f)
        spark.keyframe_insert(data_path="scale", frame=f)
    set_bezier(spark)

    # 7. Camera + Track To Rig (8-Beat Choreography)
    target = bpy.data.objects.new("CameraTarget", None)
    bpy.context.collection.objects.link(target)

    bpy.ops.object.camera_add(location=(0, 0, 0))
    cam = bpy.context.active_object
    cam.name = "MainCamera"
    cam.data.lens = 36.0
    cam.data.dof.use_dof = True
    cam.data.dof.focus_object = target
    cam.data.dof.aperture_fstop = 4.0
    scene.camera = cam

    track = cam.constraints.new(type="TRACK_TO")
    track.target = target
    track.track_axis = "TRACK_NEGATIVE_Z"
    track.up_axis = "UP_Y"

    # (frame, cam_loc, target_loc)
    cam_beats = [
        # 1. Hook: close-up on 02:14 clock inside dark cutaway office
        (1, (-1.2, -0.2, 2.35), (-2.15, -3.15, 1.90)),
        (190, (-1.5, -0.4, 2.30), (-2.15, -3.10, 1.85)),
        # 2. Intro: smooth pullback to isometric overview of whole diorama
        (460, (12.2, -11.8, 9.6), (-0.2, 0.2, 0.6)),
        # 3. Corpo 1: pan to desk phone -> then competitor car across street
        (650, (-0.4, -0.3, 2.2), (-2.05, -2.05, 1.0)),
        (930, (-0.6, 5.8, 3.4), (-3.2, 2.8, 0.5)),
        # 4. Loop aperto 1: office chaos / post-its
        (1250, (-0.8, 0.1, 2.4), (-2.5, -2.2, 1.15)),
        # 5. Corpo 2 (Kevin): follow Spark from phone -> monitor -> hero car
        (1520, (-0.3, -0.2, 2.2), (-2.05, -2.05, 1.1)),
        (1650, (-0.6, -0.1, 2.3), (-2.85, -2.35, 1.35)),
        (1780, (5.6, -3.2, 3.1), (2.2, -0.35, 0.6)),
        # 6. Loop aperto 2: fleet lit warm orange
        (2060, (7.4, -5.2, 4.6), (1.8, 1.0, 0.5)),
        # 7. Corpo 3: 08:00 Dawn inside office (clock 08:00 + coffee)
        (2250, (-0.6, 0.2, 2.35), (-2.15, -2.55, 1.45)),
        # 8. CTA + Seamless Loop: Hero isometric pullback
        (2550, (9.5, -9.2, 7.8), (0.0, 0.2, 0.6)),
        (2820, (8.8, -8.5, 7.2), (0.0, 0.0, 0.6)),
    ]
    for f, cloc, tloc in cam_beats:
        cam.location = cloc
        target.location = tloc
        cam.keyframe_insert(data_path="location", frame=f)
        target.keyframe_insert(data_path="location", frame=f)
    set_bezier(cam)
    set_bezier(target)

    PROJECT_DIR.mkdir(parents=True, exist_ok=True)
    bpy.ops.wm.save_as_mainfile(filepath=str(BLEND_OUT))
    print(f"Saved Blender scene: {BLEND_OUT}")


def render_stills() -> None:
    STILLS_DIR.mkdir(parents=True, exist_ok=True)
    scene = bpy.context.scene
    scene.render.image_settings.file_format = "PNG"
    scene.render.image_settings.color_mode = "RGB"
    for frame in (16, 460, 1650, 2250):
        scene.frame_set(frame)
        out_path = STILLS_DIR / f"qa_f{frame:04d}.png"
        scene.render.filepath = str(out_path)
        bpy.ops.render.render(write_still=True)
        print(f"Rendered QA still: {out_path}")


def render_all() -> None:
    FRAMES_DIR.mkdir(parents=True, exist_ok=True)
    scene = bpy.context.scene
    scene.render.image_settings.file_format = "PNG"
    scene.render.image_settings.color_mode = "RGB"
    scene.render.filepath = str(FRAMES_DIR / "frame_")
    bpy.ops.render.render(animation=True)
    print(f"Rendered full animation to: {FRAMES_DIR}")


def main() -> None:
    argv = sys.argv[sys.argv.index("--") + 1 :] if "--" in sys.argv else []
    parser = argparse.ArgumentParser()
    parser.add_argument("--render-stills", action="store_true")
    parser.add_argument("--render-all", action="store_true")
    args = parser.parse_args(argv)

    build_scene()
    if args.render_stills:
        render_stills()
    elif args.render_all:
        render_all()


if __name__ == "__main__":
    main()
