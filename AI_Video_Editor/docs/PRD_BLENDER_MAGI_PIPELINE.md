# PRD: Pipeline AI Commercial (Blender Blockout + Reference Assets + MAGI Video Engine)

Implementato modularmente in `AI_Video_Editor/pipeline/`:
- `pipeline/core/`: `models.py` (Pydantic schemas + `@tag` / integer-duration validation), `project_store.py` (project scaffolding + `remotion_studio/public/projects/` mirror)
- `pipeline/assets/`: `asset_manager.py` (Higgsfield Img2Img grayscale -> lived-in photorealistic locations + `@tag` registration)
- `pipeline/blender/`: `blockout_bridge.py` (Blender 5.3 headless Workbench blockout `<60s`, color-coded proxies, grayscale location snapshots, frame-exact camera patch, FFmpeg integer-second splitter)
- `pipeline/video/`: `magi_provider.py` (decoupled `VideoProvider` + `HiggsfieldMagiProvider` for `magi_2` via `.env`, chunk prompting, blockout conditioning, draft/final + cost tracker)
- `pipeline/post/`: `audio_stems.py` (`vocals`/`sfx`/`music` separation + `strip_ai_music` default, paired with `MagiCommercialComposition.tsx` in Remotion)
- `pipeline/api/` & `pipeline/ui/`: Director Review server & UI (`http://localhost:3120`) for interactive frame-range patching
