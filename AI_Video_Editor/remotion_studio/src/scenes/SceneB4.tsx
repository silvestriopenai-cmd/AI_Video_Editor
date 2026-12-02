import React from 'react';
import { CheckCircle2, Compass, XCircle } from 'lucide-react';
import { AbsoluteFill, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { COLORS, FONTS, SAFE_ZONES, SPRING_PRESETS } from '../constants';

export interface SceneB4Props {
  footer?: string;
}

/**
 * Modular Scene B4 — Il Dilemma (project_01)
 * Switch animato "CI SIAMO" vs "NON CI SIAMO" sincronizzato alle frasi (0-5.2s).
 */
export const SceneB4: React.FC<SceneB4Props> = ({
  footer = 'E se ci siamo, dove stiamo?',
}) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames, width, height } = useVideoConfig();
  const isVertical = height > width;
  const safeZone = isVertical ? SAFE_ZONES.vertical9x16 : SAFE_ZONES.horizontal16x9;

  const enter = spring({
    frame,
    fps,
    config: SPRING_PRESETS.snappy,
  });

  const exitStart = Math.max(0, durationInFrames - 8);
  const exit = spring({
    frame: Math.max(0, frame - exitStart),
    fps,
    config: SPRING_PRESETS.snappy,
  });

  // Alternanza sincronizzata sul parlato:
  // 0..18: CI SIAMO | 18..58: NON CI SIAMO | 58..156: CI SIAMO
  const isYesActive = frame < 18 || frame >= 58;
  const isNoActive = frame >= 18 && frame < 58;

  const yesScale = spring({
    frame: isYesActive ? (frame >= 58 ? frame - 58 : frame) : 0,
    fps,
    config: SPRING_PRESETS.snappy,
  });
  const noScale = spring({
    frame: isNoActive ? frame - 18 : 0,
    fps,
    config: SPRING_PRESETS.snappy,
  });

  const compassPop = spring({
    frame: Math.max(0, frame - 122),
    fps,
    config: SPRING_PRESETS.snappy,
  });

  const visibility = enter * (1 - exit);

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
      <div
        style={{
          width: '100%',
          maxWidth: 740,
          opacity: visibility,
          transform: `translateY(${(1 - enter) * 24 - exit * 16}px) scale(${0.95 + enter * 0.05})`,
          background: COLORS.cardSurfaceGradient,
          border: `1.5px solid ${COLORS.cardBorder}`,
          borderRadius: 34,
          padding: '22px 28px',
          textAlign: 'center',
          boxShadow: '0 20px 48px rgba(0, 0, 0, 0.55)',
        }}
      >
        {/* Dual Switch Pill */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'center',
            gap: 14,
          }}
        >
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 8,
              padding: '10px 20px',
              borderRadius: 14,
              backgroundColor: isYesActive ? COLORS.accent : 'rgba(255,255,255,0.08)',
              color: isYesActive ? COLORS.textOnAccent : COLORS.textSecondary,
              boxShadow: isYesActive ? `0 0 22px ${COLORS.accentGlow}` : 'none',
              transform: `scale(${isYesActive ? 1 + yesScale * 0.06 : 0.96})`,
              fontFamily: FONTS.heading,
              fontSize: 25,
              fontWeight: 800,
            }}
          >
            <CheckCircle2 size={24} strokeWidth={2.6} />
            <span>Ci siamo</span>
          </div>

          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 8,
              padding: '10px 20px',
              borderRadius: 14,
              backgroundColor: isNoActive ? COLORS.alert : 'rgba(255,255,255,0.08)',
              color: isNoActive ? COLORS.textPrimary : COLORS.textSecondary,
              boxShadow: isNoActive ? '0 0 22px rgba(255, 77, 79, 0.55)' : 'none',
              transform: `scale(${isNoActive ? 1 + noScale * 0.06 : 0.96})`,
              fontFamily: FONTS.heading,
              fontSize: 25,
              fontWeight: 800,
            }}
          >
            <XCircle size={24} strokeWidth={2.6} />
            <span>Non ci siamo</span>
          </div>
        </div>

        <div
          style={{
            height: 2,
            margin: '14px auto',
            width: '85%',
            background: `linear-gradient(90deg, transparent 0%, ${COLORS.accent} 50%, transparent 100%)`,
          }}
        />

        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 10,
            fontFamily: FONTS.heading,
            fontSize: 26,
            fontWeight: 700,
            color: COLORS.textPrimary,
          }}
        >
          <Compass
            size={26}
            color={COLORS.accent}
            strokeWidth={2.5}
            style={{ transform: `rotate(${compassPop * 180}deg)` }}
          />
          <span>{footer}</span>
        </div>
      </div>
    </AbsoluteFill>
  );
};
