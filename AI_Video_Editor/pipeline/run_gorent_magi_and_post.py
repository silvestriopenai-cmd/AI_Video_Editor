from __future__ import annotations

from pipeline.core.project_store import load_project, sync_to_remotion_public
from pipeline.post.audio_stems import separate_audio_stems
from pipeline.video.magi_provider import HiggsfieldMagiProvider


def main() -> None:
    proj = load_project("gorent_monopoli_v2")
    provider = HiggsfieldMagiProvider()

    for seg in proj.segments:
        est = provider.estimate_cost(seg, proj, mode="final")
        print(f"[{seg.segmentId}] Estimated MAGI-2 cost ({seg.durationSec}s): {est} credits")

    for seg in proj.segments:
        print(f"[{seg.segmentId}] Launching MAGI-2 with Blender blockout + Monopoli photo refs...")
        out_mp4 = provider.generate_segment(seg, proj, mode="final", seed=42)
        print(f"[{seg.segmentId}] Generated -> {out_mp4}")
        stems = separate_audio_stems(proj, str(out_mp4), seg.segmentId, strip_ai_music=True)
        print(f"[{seg.segmentId}] Audio stems separated (strip_ai_music={stems.strippedAiMusic})")

    sync_to_remotion_public(proj.projectId)
    print(f"All segments FINAL_READY! Total credits spent: {proj.totalCreditsSpent}")


if __name__ == "__main__":
    main()
