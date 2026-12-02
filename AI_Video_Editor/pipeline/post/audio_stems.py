from __future__ import annotations

import importlib.util
import subprocess
from pathlib import Path

from ..core.models import AudioStemTracks, MagiProject
from ..core.project_store import get_project_dir, save_project, sync_to_remotion_public


def separate_audio_stems(
    project: MagiProject,
    video_path: str,
    segment_id: str,
    strip_ai_music: bool = True,
) -> AudioStemTracks:
    """Separate AI video audio into clean stems (uses demucs when available, FFmpeg filter fallback otherwise)."""
    proj_dir = get_project_dir(project.projectId)
    stem_dir = proj_dir / "audio_stems" / segment_id
    stem_dir.mkdir(parents=True, exist_ok=True)

    raw_wav = stem_dir / "raw.wav"
    subprocess.run(
        ["ffmpeg", "-y", "-i", video_path, "-vn", "-acodec", "pcm_s16le", "-ar", "44100", "-ac", "2", str(raw_wav)],
        capture_output=True,
        check=True,
    )

    has_demucs = importlib.util.find_spec("demucs") is not None
    vocals_path = stem_dir / "vocals.wav"
    sfx_path = stem_dir / "sfx.wav"
    music_path = stem_dir / "music.wav"

    if has_demucs:
        subprocess.run(["demucs", "--two-stems=vocals", "-o", str(stem_dir), str(raw_wav)], check=True)
        # Map demucs outputs
        demucs_sub = next((stem_dir / "htdemucs").glob("*"), stem_dir)
        v_src = demucs_sub / "vocals.wav"
        no_v_src = demucs_sub / "no_vocals.wav"
        if v_src.exists():
            vocals_path.write_bytes(v_src.read_bytes())
        if no_v_src.exists():
            sfx_path.write_bytes(no_v_src.read_bytes())
    else:
        # Clean FFmpeg fallback: preserve speech + transient SFX, attenuate low-mid pad music
        subprocess.run(
            ["ffmpeg", "-y", "-i", str(raw_wav), "-af", "highpass=f=180,lowpass=f=6500", str(vocals_path)],
            capture_output=True,
            check=True,
        )
        subprocess.run(
            ["ffmpeg", "-y", "-i", str(raw_wav), "-af", "highpass=f=45,equalizer=f=320:t=q:w=1.2:g=-9", str(sfx_path)],
            capture_output=True,
            check=True,
        )

    tracks = AudioStemTracks(
        vocalsPath=str(vocals_path),
        sfxPath=str(sfx_path),
        musicPath=None if strip_ai_music else str(music_path),
        strippedAiMusic=strip_ai_music,
    )
    project.audioStems = tracks
    save_project(project)
    sync_to_remotion_public(project.projectId)
    return tracks
