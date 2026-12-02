from __future__ import annotations

import os
import re
import shutil
import subprocess
import urllib.request


def _hf_bin() -> str:
    return shutil.which("higgsfield") or shutil.which("higgsfield.cmd") or "higgsfield.cmd"
from abc import ABC, abstractmethod
from pathlib import Path
from typing import List, Literal, Optional

from ..core.models import MagiProject, SegmentItem, SegmentStatus
from ..core.project_store import get_project_dir, save_project, sync_to_remotion_public

BLOCKOUT_SYSTEM_INSTRUCTION = (
    "Follow the exact camera motion, shot timing, framing, and object trajectories from the provided "
    "3D blockout reference video, transforming all simple proxy geometries into photorealistic, cinematic "
    "real-world textures and lighting while keeping identity and location faithful to the attached reference images."
)


class VideoProvider(ABC):
    @abstractmethod
    def estimate_cost(self, segment: SegmentItem, project: MagiProject, mode: Literal["draft", "final"]) -> float:
        ...

    @abstractmethod
    def generate_segment(
        self,
        segment: SegmentItem,
        project: MagiProject,
        mode: Literal["draft", "final"] = "final",
        seed: Optional[int] = None,
    ) -> Path:
        ...


def compile_chunk_prompt(segment: SegmentItem, project: MagiProject) -> str:
    """Compile segment chunk prompts into MAGI timed sequence, resolving and validating @tags."""
    missing = project.validate_all_tags()
    if missing:
        raise ValueError(f"Undefined @tags in project {project.projectId}: {missing}")

    lines: List[str] = [BLOCKOUT_SYSTEM_INSTRUCTION]
    for ch in segment.chunks:
        lines.append(f"[{ch.startSec}s-{ch.endSec}s] {ch.prompt}")
    return " ".join(lines)


def collect_segment_image_refs(segment: SegmentItem, project: MagiProject) -> List[str]:
    """Resolve @tags mentioned across all chunks of a segment into local file paths."""
    amap = project.asset_map()
    seen: List[str] = []
    for ch in segment.chunks:
        for tag in re.findall(r"@[a-zA-Z0-9_]+", ch.prompt):
            asset = amap.get(tag)
            if asset and Path(asset.filePath).exists() and asset.filePath not in seen:
                seen.append(asset.filePath)
    # Always include at least existing project assets if chunk prompts referenced fewer
    return seen


class HiggsfieldMagiProvider(VideoProvider):
    """Concrete VideoProvider backed by Higgsfield CLI (magi_2 for final, configurable draft)."""

    def __init__(self) -> None:
        self.final_model = os.getenv("MAGI_MODEL", "magi_2")
        self.draft_model = os.getenv("DRAFT_VIDEO_MODEL", "kling3_0_turbo")

    def _model_for_mode(self, mode: Literal["draft", "final"]) -> str:
        return self.draft_model if mode == "draft" else self.final_model

    def estimate_cost(
        self, segment: SegmentItem, project: MagiProject, mode: Literal["draft", "final"]
    ) -> float:
        model_id = self._model_for_mode(mode)
        prompt = compile_chunk_prompt(segment, project)
        duration = min(segment.durationSec, 5) if mode == "draft" and model_id == "kling3_0_turbo" else segment.durationSec
        cmd = [
            _hf_bin(),
            "generate",
            "cost",
            model_id,
            "--duration",
            str(duration),
            "--aspect-ratio",
            project.aspectRatio,
            "--prompt",
            prompt,
        ]
        res = subprocess.run(cmd, capture_output=True, text=True)
        m = re.search(r"([0-9]+(?:\.[0-9]+)?)\s+credits", res.stdout)
        val = float(m.group(1)) if m else (duration * (1.5 if mode == "draft" else 2.5))
        segment.estimatedCostCredits = val
        save_project(project)
        return val

    def generate_segment(
        self,
        segment: SegmentItem,
        project: MagiProject,
        mode: Literal["draft", "final"] = "final",
        seed: Optional[int] = None,
    ) -> Path:
        if not segment.blockoutVideoPath or not Path(segment.blockoutVideoPath).exists():
            raise FileNotFoundError(f"Missing blockout video for segment {segment.segmentId}")

        model_id = self._model_for_mode(mode)
        prompt = compile_chunk_prompt(segment, project)
        img_refs = collect_segment_image_refs(segment, project)
        cost = self.estimate_cost(segment, project, mode)

        proj_dir = get_project_dir(project.projectId)
        out_dir = proj_dir / "generations" / mode
        out_dir.mkdir(parents=True, exist_ok=True)
        out_mp4 = out_dir / f"{segment.segmentId}_{mode}.mp4"

        cmd: List[str] = [
            _hf_bin(),
            "generate",
            "create",
            model_id,
            "--aspect-ratio",
            project.aspectRatio,
            "--prompt",
            prompt,
        ]

        if model_id == "magi_2":
            # Important schema constraint: do NOT mix start_image/end_image with video_references/image_references
            cmd += [
                "--duration",
                str(segment.durationSec),
                "--video-references",
                segment.blockoutVideoPath,
                "--generate-audio",
                "true",
            ]
            for img_p in img_refs:
                cmd += ["--image-references", img_p]
            if seed is not None:
                cmd += ["--seed", str(seed)]
        else:
            # Draft fallback (e.g. kling3_0_turbo 3s or 5s using first reference image)
            dur = 3 if segment.durationSec <= 4 else 5
            cmd += ["--duration", str(dur)]
            if img_refs:
                cmd += ["--start-image", img_refs[0]]

        cmd.append("--wait")
        res = subprocess.run(cmd, capture_output=True, text=True, check=True)
        lines = [ln.strip() for ln in res.stdout.splitlines() if ln.strip()]
        url = lines[-1]
        urllib.request.urlretrieve(url, out_mp4)

        if mode == "draft":
            segment.draftVideoUrl = url
            segment.draftVideoPath = str(out_mp4)
            segment.status = SegmentStatus.DRAFT_READY
        else:
            segment.finalVideoUrl = url
            segment.finalVideoPath = str(out_mp4)
            segment.status = SegmentStatus.FINAL_READY

        segment.spentCostCredits += cost
        project.totalCreditsSpent += cost
        save_project(project)
        sync_to_remotion_public(project.projectId)
        return out_mp4
