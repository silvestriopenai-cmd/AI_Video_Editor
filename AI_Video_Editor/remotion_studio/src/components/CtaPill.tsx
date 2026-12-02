import React from 'react';
import { MousePointerClick } from 'lucide-react';
import { AbsoluteFill, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { COLORS, FONTS, SAFE_ZONES, SPRING_PRESETS } from '../constants';

export interface CtaPillProps {
  label?: string;
}

/**
 * Signature CTA Pill "Clicca qui" (Stile Green Theory):
 * - Ingresso elastico con spring()
 * - Cursore lucide-react che scende, clicca e genera un ripple verde neon
 */
export const CtaPill: React.FC<CtaPillProps> = ({ label = 'Clicca qui' }) => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  const isVertical = height > width;
  const safeZone = isVertical ? SAFE_ZONES.vertical9x16 : SAFE_ZONES.horizontal16x9;

  const enter = spring({
    frame,
    fps,
    config: SPRING_PRESETS.snappy,
  });

  // Cursore entra al frame 16, fa tap al frame 30
  const cursorEnter = spring({
    frame: Math.max(0, frame - 16),
    fps,
    config: SPRING_PRESETS.smooth,
  });

  const clickDown = spring({
    frame: Math.max(0, frame - 30),
    fps,
    config: SPRING_PRESETS.snappy,
  });

  const clickRelease = spring({
    frame: Math.max(0, frame - 37),
    fps,
    config: SPRING_PRESETS.snappy,
  });

  const ripple = spring({
    frame: Math.max(0, frame - 31),
    fps,
    config: SPRING_PRESETS.heavy,
  });

  const pressCompression = Math.max(0, clickDown - clickRelease);
  const pulsePhase = Math.sin((frame / fps) * Math.PI * 2.2);
  const pulseScale = 1 + pulsePhase * 0.025 - pressCompression * 0.06;

  return (
    <AbsoluteFill
      style={{
        pointerEvents: 'none',
        justifyContent: 'flex-end',
        alignItems: 'center',
        paddingBottom: safeZone.bottom,
        paddingLeft: safeZone.left,
        paddingRight: safeZone.right,
      }}
    >
      <div style={{ position: 'relative', display: 'inline-flex', alignItems: 'center' }}>
        {/* Ripple Ring al momento del click */}
        {frame >= 31 && ripple < 0.98 ? (
          <div
            style={{
              position: 'absolute',
              inset: -12,
              borderRadius: 999,
              border: `3px solid ${COLORS.accentLight}`,
              opacity: (1 - ripple) * 0.85,
              transform: `scale(${1 + ripple * 0.45})`,
            }}
          />
        ) : null}

          <div
            style={{
              opacity: enter,
              transform: `translateY(${(1 - enter) * 28}px) scale(${(0.88 + enter * 0.12) * pulseScale})`,
              background: COLORS.ctaGradient,
              borderRadius: 999,
              padding: '22px 64px',
              border: '2px solid rgba(255, 243, 176, 0.85)',
              boxShadow: `0 0 32px ${COLORS.accentGlow}, 0 12px 28px rgba(0, 0, 0, 0.45)`,
            }}
          >
            <span
              style={{
                fontFamily: FONTS.heading,
                fontSize: isVertical ? 52 : 44,
                fontWeight: 800,
                color: COLORS.textOnAccent,
                letterSpacing: '-0.02em',
              }}
            >
              {label}
            </span>
          </div>

        {/* Cursore animato lucide-react */}
        <div
          style={{
            position: 'absolute',
            right: -18,
            bottom: -22,
            opacity: cursorEnter,
            transform: `translate(${(1 - cursorEnter) * 44}px, ${(1 - cursorEnter) * 44 + pressCompression * 6}px) scale(${1 - pressCompression * 0.18})`,
            filter: 'drop-shadow(0 6px 14px rgba(0,0,0,0.65))',
          }}
        >
          <MousePointerClick size={54} color={COLORS.textPrimary} fill={COLORS.accent} strokeWidth={2.2} />
        </div>
      </div>
    </AbsoluteFill>
  );
};
