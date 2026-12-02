from __future__ import annotations

import re
from enum import Enum
from typing import Dict, List, Literal, Optional
from pydantic import BaseModel, Field, field_validator, model_validator

TAG_PATTERN = re.compile(r"@[a-zA-Z0-9_]+")


class AssetType(str, Enum):
    CHARACTER = "character"
    LOCATION = "location"
    PRODUCT = "product"


class SegmentStatus(str, Enum):
    PENDING_BLOCKOUT = "pending_blockout"
    BLOCKOUT_READY = "blockout_ready"
    DRAFT_READY = "draft_ready"
    FINAL_READY = "final_ready"


class AssetItem(BaseModel):
    tag: str = Field(..., description="Unique @tag, e.g. @protagonist")
    type: AssetType
    filePath: str
    blenderColorHex: Optional[str] = None
    sourceGrayscale: Optional[str] = None
    approved: bool = False

    @field_validator("tag")
    @classmethod
    def validate_tag_format(cls, v: str) -> str:
        if not v.startswith("@") or not re.fullmatch(r"@[a-zA-Z0-9_]+", v):
            raise ValueError(f"Invalid @tag '{v}': must match @[a-zA-Z0-9_]+")
        return v


class ShotItem(BaseModel):
    id: str
    start_frame: int = Field(..., ge=0)
    end_frame: int = Field(..., gt=0)
    duration_sec: int = Field(..., ge=1, description="Integer seconds for MAGI")
    camera_move: Literal["pan", "dolly", "whip-pan", "static", "orbit", "crane", "drone_fly"]
    lens_mm: int = Field(default=35, ge=12, le=200)
    location_tag: str
    character_tags: List[str] = Field(default_factory=list)
    product_tags: List[str] = Field(default_factory=list)
    action_description: str
    photo_style: str = "Cinematic anamorphic dusk, warm Christmas lights, filmic AgX contrast"

    @model_validator(mode="after")
    def validate_frames(self) -> "ShotItem":
        if self.end_frame <= self.start_frame:
            raise ValueError(f"Shot {self.id}: end_frame must be > start_frame")
        return self


class ShotList(BaseModel):
    projectId: str
    brief: str
    fps: int = 24
    aspectRatio: Literal["16:9", "9:16", "1:1", "4:3", "3:4", "21:9"] = "9:16"
    targetDurationSec: int = Field(..., ge=1)
    shots: List[ShotItem]


class ChunkPrompt(BaseModel):
    startSec: int = Field(..., ge=0)
    endSec: int = Field(..., gt=0)
    prompt: str

    @model_validator(mode="after")
    def validate_range(self) -> "ChunkPrompt":
        if self.endSec <= self.startSec:
            raise ValueError("Chunk endSec must be > startSec")
        return self


class SegmentItem(BaseModel):
    segmentId: str
    durationSec: int = Field(..., ge=1, description="Must be an integer number of seconds for MAGI")
    blockoutVideoPath: Optional[str] = None
    chunks: List[ChunkPrompt]
    status: SegmentStatus = SegmentStatus.PENDING_BLOCKOUT
    draftVideoUrl: Optional[str] = None
    draftVideoPath: Optional[str] = None
    finalVideoUrl: Optional[str] = None
    finalVideoPath: Optional[str] = None
    estimatedCostCredits: float = 0.0
    spentCostCredits: float = 0.0


class AudioStemTracks(BaseModel):
    vocalsPath: Optional[str] = None
    sfxPath: Optional[str] = None
    musicPath: Optional[str] = None
    strippedAiMusic: bool = True


class MotionGraphicOverlay(BaseModel):
    id: str
    startSec: float = Field(..., ge=0.0)
    durationSec: float = Field(..., gt=0.0)
    kind: Literal["hook_alert", "location_tag", "benefit_pills", "cta_card", "title_card"]
    headline: str
    subline: Optional[str] = None
    accentColor: str = "#E6242E"


class MagiProject(BaseModel):
    projectId: str
    title: str
    fps: int = 24
    aspectRatio: Literal["16:9", "9:16", "1:1", "4:3", "3:4", "21:9"] = "9:16"
    brief: str = ""
    assets: List[AssetItem] = Field(default_factory=list)
    shotlist: Optional[ShotList] = None
    segments: List[SegmentItem] = Field(default_factory=list)
    overlays: List[MotionGraphicOverlay] = Field(default_factory=list)
    audioStems: Optional[AudioStemTracks] = None
    totalCreditsSpent: float = 0.0
    metadata: Dict[str, str] = Field(default_factory=dict)

    def asset_map(self) -> Dict[str, AssetItem]:
        return {a.tag: a for a in self.assets}

    def validate_all_tags(self) -> List[str]:
        """Return list of missing @tags referenced in shotlist or segment chunks."""
        known = set(self.asset_map().keys())
        missing: List[str] = []

        if self.shotlist:
            for s in self.shotlist.shots:
                for tag in [s.location_tag, *s.character_tags, *s.product_tags]:
                    if tag not in known and tag not in missing:
                        missing.append(tag)

        for seg in self.segments:
            for ch in seg.chunks:
                for tag in TAG_PATTERN.findall(ch.prompt):
                    if tag not in known and tag not in missing:
                        missing.append(tag)
        return missing
