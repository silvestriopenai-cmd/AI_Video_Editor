import React from 'react';
import { AlertTriangle } from 'lucide-react';
import { AbsoluteFill, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { COLORS, FONTS, SAFE_ZONES, SPRING_PRESETS } from '../constants';

export interface SceneB3Props {
  label?: string;
}

/**
 * Modular Scene B3 — Climax / Reazione (project_01)
 * Whip-pan + impatto elastico sul badge verde neon con glow pulsante.
 */
export const SceneB3: React.FC<SceneB3Props> = ({ label = 'Cosa assurda' }) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames, width, height } = useVideoConfig();
  const isVertical = height > width;
  const safeZone = isVertical ? SAFE_ZONES.vertical9x16 : SAFE_ZONES.horizontal16x9;

  const enter = spring({
    frame,
    fps,
    config: SPRING_PRESETS.snappy,
  });

  const impact = spring({
    frame: Math.max(0, frame - 8),
    fps,
    config: SPRING_PRESETS.snappy,
  });

  const exitStart = Math.max(0, durationInFrames - 6);
  const exit = spring({
    frame: Math.max(0, frame - exitStart),
    fps,
    config: SPRING_PRESETS.snappy,
  });

  const visibility = enter * (1 - exit);
  const pulse = 1 + Math.sin((frame / fps) * Math.PI * 5) * 0.03;

  return (
    <AbsoluteFill
      style={{
        pointerEvents: 'none',
        justifyContent: 'flex-end',
        alignItems: 'center',
        paddingBottom: safeZone.bottom + 20,
        paddingLeft: safeZone.left,
        paddingRight: safeZone.right,
      }}
    >
      <div
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: 12,
          opacity: visibility,
          transform: `translateY(${(1 - enter) * 24}px) scale(${(0.85 + enter * 0.15 + impact * 0.06) * pulse})`,
          backgroundColor: COLORS.accent,
          borderRadius: 14,
          padding: '16px 34px',
          border: '2px solid rgba(255, 255, 255, 0.45)',
          boxShadow: `0 0 34px ${COLORS.accentGlow}, 0 12px 28px rgba(0, 0, 0, 0.50)`,
        }}
      >
        <AlertTriangle size={32} color={COLORS.textOnAccent} strokeWidth={2.8} />
        <span
          style={{
            fontFamily: FONTS.heading,
            fontSize: isVertical ? 38 : 34,
            fontWeight: 900,
            color: COLORS.textOnAccent,
            letterSpacing: '-0.02em',
          }}
        >
          {label}
        </span>
      </div>
    </AbsoluteFill>
  );
};
