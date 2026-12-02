from __future__ import annotations

import time
from pathlib import Path

from pipeline.assets.asset_manager import register_asset
from pipeline.blender.blockout_bridge import run_blender_blockout
from pipeline.core.models import (
    AssetType,
    ChunkPrompt,
    MagiProject,
    MotionGraphicOverlay,
    SegmentItem,
    ShotItem,
    ShotList,
)
from pipeline.core.project_store import init_project_workspace, save_project

PHOTOS_DIR = Path(r"c:\Users\amore\Desktop\VideoEditor\AI_Video_Editor\02_raw_footage\gorent_monopoli\photos")


def build_gorent_project() -> MagiProject:
    project_id = "gorent_monopoli_v2"
    shotlist = ShotList(
        projectId=project_id,
        brief=(
            "Spot pubblicitario cinematografico natalizio per GO!RENT Autonoleggio a Monopoli (gorentgo.it). "
            "Hook sul problema principale degli autonoleggi (1.500 euro bloccati e costi extra), poi guida "
            "da film sul lungomare e Porto Vecchio di Monopoli illuminato dalle luci di Natale, zero sorprese."
        ),
        fps=24,
        aspectRatio="9:16",
        targetDurationSec=16,
        shots=[
            ShotItem(
                id="shot_01",
                start_frame=0,
                end_frame=96,
                duration_sec=4,
                camera_move="static",
                lens_mm=35,
                location_tag="@porto_vecchio",
                character_tags=["@protagonist"],
                product_tags=["@product"],
                action_description=(
                    "Moody cinema opener: driver holding a wrapped Christmas gift looks stressed after seeing a "
                    "car rental block notice on his phone at dusk near the stone archway, warm streetlights behind"
                ),
            ),
            ShotItem(
                id="shot_02",
                start_frame=96,
                end_frame=192,
                duration_sec=4,
                camera_move="drone_fly",
                lens_mm=28,
                location_tag="@porto_antico",
                character_tags=[],
                product_tags=["@product"],
                action_description=(
                    "Cinematic aerial drone sweep descending smoothly over Monopoli Porto Antico historic white "
                    "walls and blue fishing boats with warm Christmas fairy lights glowing at golden twilight"
                ),
            ),
            ShotItem(
                id="shot_03",
                start_frame=192,
                end_frame=288,
                duration_sec=4,
                camera_move="orbit",
                lens_mm=35,
                location_tag="@porta_vecchia",
                character_tags=["@protagonist"],
                product_tags=["@product"],
                action_description=(
                    "Low tracking cinema shot around a sleek dark metallic compact SUV cruising smoothly along "
                    "Monopoli coastal bastion promenade, warm golden reflections shimmering on the car paint"
                ),
            ),
            ShotItem(
                id="shot_04",
                start_frame=288,
                end_frame=384,
                duration_sec=4,
                camera_move="crane",
                lens_mm=42,
                location_tag="@porto_vecchio",
                character_tags=["@protagonist"],
                product_tags=["@product"],
                action_description=(
                    "Driver steps out smiling by Monopoli waterfront, catching the car keys effortlessly as camera "
                    "cranes up over the glowing harbor at Christmas twilight"
                ),
            ),
        ],
    )

    segments = [
        SegmentItem(
            segmentId="seg_01",
            durationSec=8,
            chunks=[
                ChunkPrompt(
                    startSec=0,
                    endSec=4,
                    prompt=(
                        "35mm cinema scene in @porto_vecchio Monopoli at Christmas twilight: a stylish traveler holding a "
                        "Christmas present checks his phone looking frustrated by a surprise deposit block, moody blue-gold dusk contrast."
                    ),
                ),
                ChunkPrompt(
                    startSec=4,
                    endSec=8,
                    prompt=(
                        "Smooth cinematic drone shot swooping low over @porto_antico Monopoli white stone houses, blue fishing boats, "
                        "and warm golden Christmas lights reflecting on dark calm harbor water toward @product sleek dark SUV."
                    ),
                ),
            ],
        ),
        SegmentItem(
            segmentId="seg_02",
            durationSec=8,
            chunks=[
                ChunkPrompt(
                    startSec=0,
                    endSec=4,
                    prompt=(
                        "Dynamic low tracking car commercial shot along @porta_vecchia Monopoli ancient stone seafront bastions: "
                        "@product sleek dark SUV gliding along the wet limestone road with golden Christmas streetlamp reflections."
                    ),
                ),
                ChunkPrompt(
                    startSec=4,
                    endSec=8,
                    prompt=(
                        "Warm cinema finale at @porto_vecchio Monopoli harbor: happy traveler unlocks the car seamlessly by the waterfront, "
                        "camera cranes slowly up framing Monopoli skyline and glowing festive lights, anamorphic bokeh."
                    ),
                ),
            ],
        ),
    ]

    overlays = [
        MotionGraphicOverlay(
            id="ov_hook",
            startSec=0.4,
            durationSec=3.4,
            kind="hook_alert",
            headline="1.500€ BLOCCATI?",
            subline="A Natale nessuna sorpresa.",
            accentColor="#E6242E",
        ),
        MotionGraphicOverlay(
            id="ov_loc",
            startSec=4.4,
            durationSec=3.2,
            kind="location_tag",
            headline="MONOPOLI • PORTO VECCHIO",
            subline="Ritiro rapido, zero costi nascosti",
            accentColor="#FFCE70",
        ),
        MotionGraphicOverlay(
            id="ov_benefits",
            startSec=8.5,
            durationSec=3.4,
            kind="benefit_pills",
            headline="PREZZO CHIARO • ANCHE 1 GIORNO",
            subline="Auto & Scooter • Assistenza diretta in sede",
            accentColor="#34D399",
        ),
        MotionGraphicOverlay(
            id="ov_cta",
            startSec=12.2,
            durationSec=3.8,
            kind="cta_card",
            headline="GO!RENT MONOPOLI",
            subline="gorentgo.it  •  Via Europa Libera 15/F  •  WA 340 1849414",
            accentColor="#E6242E",
        ),
    ]

    proj = MagiProject(
        projectId=project_id,
        title="GO!RENT Monopoli — Spot Natale (Blender + MAGI-2)",
        fps=24,
        aspectRatio="9:16",
        brief=shotlist.brief,
        shotlist=shotlist,
        segments=segments,
        overlays=overlays,
    )

    init_project_workspace(proj)

    # Register real Monopoli photo assets & proxy color-coding tags
    register_asset(proj, "@porto_vecchio", AssetType.LOCATION, str(PHOTOS_DIR / "porto_vecchio.jpg"), approved=True)
    register_asset(proj, "@porto_antico", AssetType.LOCATION, str(PHOTOS_DIR / "porto_antico.jpg"), approved=True)
    register_asset(proj, "@porta_vecchia", AssetType.LOCATION, str(PHOTOS_DIR / "porta_vecchia.jpg"), approved=True)
    register_asset(proj, "@product", AssetType.PRODUCT, str(PHOTOS_DIR / "porto_vecchio.jpg"), blender_color_hex="#00E676", approved=True)
    register_asset(proj, "@protagonist", AssetType.CHARACTER, str(PHOTOS_DIR / "porto_antico.jpg"), blender_color_hex="#E63946", approved=True)

    missing = proj.validate_all_tags()
    assert not missing, f"Missing tags: {missing}"
    save_project(proj)
    return proj


if __name__ == "__main__":
    t0 = time.time()
    proj = build_gorent_project()
    full_mp4 = run_blender_blockout(proj, width=540, height=960)
    elapsed = time.time() - t0
    print(f"Blender Phase 1+2 completed in {elapsed:.1f}s -> {full_mp4}")
