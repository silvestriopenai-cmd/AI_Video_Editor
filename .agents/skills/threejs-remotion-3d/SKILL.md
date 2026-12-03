---
name: threejs-remotion-3d
description: >-
  Create viral 3D animated videos using Three.js, React Three Fiber (@react-three/fiber),
  @react-three/drei, and Remotion (@remotion/three) with deterministic frame-based animation,
  cinematic lighting, camera choreography, and ElevenLabs voiceover sync (no paid AI video
  generators required).
---

# Three.js + Remotion Viral 3D Animation Skill

Build crisp, deterministic 3D animated videos, explainers, and faceless viral shorts (`1080x1920 @ 30fps` vertical or `1920x1080 @ 30fps` horizontal) directly in React + Three.js inside Remotion Studio.

## Installed Stack (`remotion_studio`)
- `three` + `@types/three`
- `@remotion/three` (`<ThreeCanvas>`)
- `@react-three/fiber` (React 18 compatible v8)
- `@react-three/drei` (React 18 compatible v9)
- `remotion` v4 (`useCurrentFrame`, `useVideoConfig`, `spring`, `interpolate`, `Sequence`, `Audio`)

## Critical Deterministic Rendering Rules (Never Break These)
1. **NEVER use `useFrame` with `delta` or `Date.now()` or `Math.random()`** — Remotion renders frames in parallel out-of-order across headless Chromium workers.
2. **Drive 100% of 3D transforms from `useCurrentFrame()` and `useVideoConfig()`**:
   - Compute `const frame = useCurrentFrame(); const { fps } = useVideoConfig(); const t = frame / fps;`
   - Pass `frame` / `t` as props into 3D scene components, or read `useCurrentFrame()` inside `<ThreeCanvas>` children.
   - Use `spring({ frame, fps, config })` and `interpolate(frame, [a, b], [v0, v1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })`.
3. **Always wrap 3D scenes in `<ThreeCanvas width={width} height={height} shadows camera={{ position, fov }}>`** from `@remotion/three`.
4. **Smooth Camera Choreography**:
   - Move the camera smoothly using `interpolate` + `camera.lookAt(tx, ty, tz)` inside a tiny helper component that updates `useThree((s) => s.camera)` synchronously during render/layout for the current `frame`.
5. **Visual Polish & Viral Pacing**:
   - Cut or shift camera angle every **2.5–4.0 seconds** (high retention).
   - Use **3-point lighting**: warm key directional light (`castShadow`), cool rim light, and subtle ambient/hemisphere fill.
   - Use high-contrast dark moody backgrounds (`#0B0A07` or deep night `#090B14`) with vivid emissive accents (`#FF5A1F`, `#22C55E`, `#FFD166`).
   - Pair 3D visuals with bold kinetic captions (`Inter` 800–900) and snappy procedural/licensed SFX hits on every scene transition.

## Production Workflow (Master Prompt Pipeline)
1. **Hook & Script (0–3s rule)**: Open immediately on a visual conflict, concrete number, or dramatic question.
2. **Voiceover**: Generate or import narration (`ElevenLabs` or recorded audio) + word-level timestamps (`WordTiming[]`).
3. **Scene Storyboard**: Map every 3–6 second beat to a distinct 3D `<Sequence>` with dedicated camera framing, hero 3D props/characters, and clear visual metaphor.
4. **Live Preview**: Inspect every beat interactively at `http://localhost:3110/<CompositionId>`.
5. **Deterministic Export**:
   ```powershell
   npx remotion render src/index.ts <CompositionId> "output.mp4" --codec=h264 --crf=16 --gl=angle
   ```
   *(Use `--gl=angle` or `--gl=swiftshader` on headless Windows if WebGL needs explicit backend selection.)*
