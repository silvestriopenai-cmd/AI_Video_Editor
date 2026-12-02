from __future__ import annotations

import os
import shutil
import subprocess
from pathlib import Path
from typing import Optional

from ..core.models import AssetItem, AssetType, MagiProject
from ..core.project_store import get_project_dir, save_project, sync_to_remotion_public


def _hf_bin() -> str:
    return shutil.which("higgsfield") or shutil.which("higgsfield.cmd") or "higgsfield.cmd"

LIVED_IN_LOCATION_TEMPLATE = (
    "Transform this architectural/harbor layout into a photorealistic, lived-in cinema scene "
    "with natural textures, warm coastal Christmas evening lighting, subtle reflections on wet stone, "
    "real atmospheric depth, 35mm cinema lens, keeping exact perspective and framing: {extra}"
)


def enhance_grayscale_location(
    project: MagiProject,
    tag: str,
    source_image: str,
    extra_prompt: str = "",
    blender_color_hex: Optional[str] = None,
    aspect_ratio: str = "9:16",
    model: Optional[str] = None,
) -> AssetItem:
    """Turn a Blender grayscale snapshot (or raw photo) into a photorealistic tagged reference asset."""
    model_id = model or os.getenv("IMG2IMG_MODEL", "gpt_image_2_6")
    proj_dir = get_project_dir(project.projectId)
    loc_dir = proj_dir / "assets" / "locations"
    loc_dir.mkdir(parents=True, exist_ok=True)

    clean_name = tag.lstrip("@")
    out_file = loc_dir / f"{clean_name}.png"
    prompt = LIVED_IN_LOCATION_TEMPLATE.format(extra=extra_prompt or "photorealistic location")

    cmd = [
        _hf_bin(),
        "generate",
        "create",
        model_id,
        "--image",
        source_image,
        "--aspect-ratio",
        aspect_ratio,
        "--prompt",
        prompt,
        "--wait",
    ]
    res = subprocess.run(cmd, capture_output=True, text=True, check=True)
    # Last non-empty line contains the output URL from higgsfield --wait
    lines = [ln.strip() for ln in res.stdout.splitlines() if ln.strip()]
    url = lines[-1]

    import urllib.request

    urllib.request.urlretrieve(url, out_file)

    item = register_asset(
        project=project,
        tag=tag,
        asset_type=AssetType.LOCATION,
        file_path=str(out_file),
        blender_color_hex=blender_color_hex,
        source_grayscale=source_image,
        approved=False,
    )
    return item


def register_asset(
    project: MagiProject,
    tag: str,
    asset_type: AssetType,
    file_path: str,
    blender_color_hex: Optional[str] = None,
    source_grayscale: Optional[str] = None,
    approved: bool = True,
) -> AssetItem:
    item = AssetItem(
        tag=tag,
        type=asset_type,
        filePath=file_path,
        blenderColorHex=blender_color_hex,
        sourceGrayscale=source_grayscale,
        approved=approved,
    )
    project.assets = [a for a in project.assets if a.tag != tag] + [item]
    save_project(project)
    sync_to_remotion_public(project.projectId)
    return item
