export interface WordTimestamp {
  word: string;
  start: number; // seconds (millisecond precision)
  end: number;   // seconds (millisecond precision)
  probability?: number;
}

export interface SceneConfig {
  id: string;              // Unique scene ID: "B1", "B2", "B3"...
  component: string;       // Registered component name in src/scenes/index.ts
  startSec: number;
  endSec: number;
  showCaptions?: boolean;  // Defaults to true
  captionPosition?: 'center-low' | 'top';
  punchInScale?: number;   // Optional subtle zoom on A-roll (e.g. 1.07)
  greenFlashOnEnter?: boolean; // Signature GreenTheory neon flash on scene cut
  whipPanOnEnter?: boolean;    // Signature Whip Pan motion streak on scene cut
  props?: Record<string, unknown>;
}

export interface ProjectConfig {
  projectName: string;
  fps: number;
  width: number;
  height: number;
  durationInSeconds: number;
  aRollSrc?: string;       // Path relative to remotion_studio/public/ (e.g. "project_01/a_roll_clean.mp4")
  accentColor?: string;    // Optional override for caption keyword highlight color
  highlightKeywords?: string[];
  words: WordTimestamp[];
  scenes: SceneConfig[];
}

export interface BrandTokens {
  colors: {
    bgDark: string;
    cardSurface: string;
    cardBorder: string;
    textPrimary: string;
    textSecondary: string;
    accent: string;
    alert: string;
  };
  fonts: {
    heading: string;
    captions: string;
    mono: string;
  };
  safeArea9x16: {
    top: number;
    bottom: number;
    left: number;
    right: number;
  };
}

// ============================================================
// Additive Types: Blender + MAGI Pipeline (Non-Destructive)
// ============================================================

export interface MagiAssetItem {
  tag: string;
  type: 'character' | 'location' | 'product';
  filePath: string;
  blenderColorHex?: string;
  sourceGrayscale?: string;
  approved?: boolean;
}

export interface MagiChunkPrompt {
  startSec: number;
  endSec: number;
  prompt: string;
}

export interface MagiSegmentItem {
  segmentId: string;
  durationSec: number;
  blockoutVideoPath?: string;
  chunks: MagiChunkPrompt[];
  status: 'pending_blockout' | 'blockout_ready' | 'draft_ready' | 'final_ready';
  draftVideoUrl?: string;
  draftVideoPath?: string;
  finalVideoUrl?: string;
  finalVideoPath?: string;
}

export interface MagiOverlayItem {
  id: string;
  startSec: number;
  durationSec: number;
  kind: 'hook_alert' | 'location_tag' | 'benefit_pills' | 'cta_card' | 'title_card';
  headline: string;
  subline?: string;
  accentColor?: string;
}

export interface MagiProjectManifest {
  projectId: string;
  title: string;
  fps: number;
  aspectRatio: string;
  assets: MagiAssetItem[];
  segments: MagiSegmentItem[];
  overlays: MagiOverlayItem[];
  audioStems?: {
    vocalsPath?: string;
    sfxPath?: string;
    musicPath?: string;
    strippedAiMusic?: boolean;
  };
}
