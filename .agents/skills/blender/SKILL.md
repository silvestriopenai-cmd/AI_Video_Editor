---
name: blender
description: >-
  Generate and render 3D scenes, logos, product shots, camera fly-throughs, and
  animated overlays using Blender 5.3.0 headless Python scripting (bpy) for
  video ads and Remotion compositions.
---

# Blender 5.3 Headless 3D Video & Motion Skill

Use this skill whenever the task needs real 3D geometry, 3D logos/typography,
photorealistic lighting, camera fly-throughs, or `.glb` / `.fbx` animation
rendered for Remotion (`1080x1920 @ 30fps` vertical or `1920x1080` horizontal).

## Environment

- **Executable (Windows)**: `C:\Program Files\Blender Foundation\Blender 5.3\blender.exe`
- **Headless invocation**:
  ```powershell
  & "C:\Program Files\Blender Foundation\Blender 5.3\blender.exe" --background --python "path\to\scene.py"
  ```
- Keep temporary `.py` and `.blend` scripts in the scratch directory unless saving reusable project assets.

## Core Rendering Rules

1. **Always match the target Remotion format**:
   - `scene.render.resolution_x = 1080`
   - `scene.render.resolution_y = 1920`
   - `scene.render.fps = 30`
   - `scene.render.resolution_percentage = 100`
2. **Engine choice**:
   - Fast motion graphics / 3D logos / quick previews: `BLENDER_EEVEE_NEXT` (or `EEVEE` fallback via `try/except`) with `taa_render_samples = 32`–`64`.
   - Photorealistic car/product/glass/studio shots: `CYCLES` with `use_denoising = True` (`samples = 64`–`128`).
3. **Transparent overlay vs full scene**:
   - **Overlay for Remotion** (3D logo, badge, stamp, object over real footage):
     - `scene.render.film_transparent = True`
     - Render PNG RGBA sequence (`scene.render.image_settings.file_format = 'PNG'`, `color_mode = 'RGBA'`), then encode with `ffmpeg` or load frame sequence / ProRes 4444 / WebM VP9 alpha.
   - **Full 3D scene / background**:
     - `scene.render.film_transparent = False`
     - Render PNG sequence -> `ffmpeg -framerate 30 -i frame_%04d.png -c:v libx264 -crf 14 -pix_fmt yuv420p out.mp4`.
4. **Cinematic Lighting & Camera**:
   - Always configure `AgX` view transform (`scene.view_settings.view_transform = 'AgX'`) for filmic highlight roll-off.
   - Use 3-point area lighting (warm key, cool/crimson rim, soft fill) + subtle `Track To` camera constraint + smooth Bezier keyframes (`keyframe_interpolation = 'BEZIER'`).
   - Enable `camera.data.dof.use_dof = True` for shallow DSLR depth of field when framing hero 3D subjects.
5. **Importing Higgsfield 3D Assets (`.glb`)**:
   - `bpy.ops.import_scene.gltf(filepath=glb_path)`
   - Normalize scale/origin to `(0, 0, 0)` before parenting to an Empty for clean turntable or camera-orbit animation.
6. **Visual QA Mandatory**:
   - Always render 1–2 test still frames (`--render-frame 1`, `--render-frame 30`) and inspect them with `read_file` before running a full animation render.
