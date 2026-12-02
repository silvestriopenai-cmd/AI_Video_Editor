from __future__ import annotations

import json
import os
import shutil
from pathlib import Path
from typing import Dict

from .models import MagiProject

AI_EDITOR_ROOT = Path(__file__).resolve().parents[2]
PROJECTS_ROOT = AI_EDITOR_ROOT / "projects"
REMOTION_PUBLIC_PROJECTS = AI_EDITOR_ROOT / "remotion_studio" / "public" / "projects"

PROJECT_SUBDIRS = [
    "assets/characters",
    "assets/locations",
    "assets/products",
    "blockouts",
    "generations/draft",
    "generations/final",
    "audio_stems",
]


def get_project_dir(project_id: str) -> Path:
    return PROJECTS_ROOT / project_id


def init_project_workspace(project: MagiProject) -> Dict[str, Path]:
    """Create canonical PRD folder hierarchy without disturbing legacy projects."""
    root = get_project_dir(project.projectId)
    paths: Dict[str, Path] = {"root": root}
    for rel in PROJECT_SUBDIRS:
        d = root / rel
        d.mkdir(parents=True, exist_ok=True)
        paths[rel] = d

    save_project(project)
    sync_to_remotion_public(project.projectId)
    return paths


def save_project(project: MagiProject) -> Path:
    root = get_project_dir(project.projectId)
    root.mkdir(parents=True, exist_ok=True)
    proj_file = root / "project.json"
    proj_file.write_text(project.model_dump_json(indent=2), encoding="utf-8")

    if project.shotlist is not None:
        sl_file = root / "shotlist.json"
        sl_file.write_text(project.shotlist.model_dump_json(indent=2), encoding="utf-8")

    return proj_file


def load_project(project_id: str) -> MagiProject:
    proj_file = get_project_dir(project_id) / "project.json"
    data = json.loads(proj_file.read_text(encoding="utf-8"))
    return MagiProject.model_validate(data)


def sync_to_remotion_public(project_id: str) -> Path:
    """Mirror generated media & manifest into remotion_studio/public/projects/<id>."""
    src_root = get_project_dir(project_id)
    dst_root = REMOTION_PUBLIC_PROJECTS / project_id
    dst_root.mkdir(parents=True, exist_ok=True)

    for rel in ["project.json", "shotlist.json"]:
        s = src_root / rel
        if s.exists():
            shutil.copy2(s, dst_root / rel)

    for sub in ["assets", "blockouts", "generations", "audio_stems"]:
        s_dir = src_root / sub
        d_dir = dst_root / sub
        if s_dir.exists():
            shutil.copytree(s_dir, d_dir, dirs_exist_ok=True)

    return dst_root
