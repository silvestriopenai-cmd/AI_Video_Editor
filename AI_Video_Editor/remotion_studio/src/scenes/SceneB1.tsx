import React from 'react';
import { ArrowRight, Cat, Rat } from 'lucide-react';
import { AbsoluteFill, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { COLORS, FONTS, SAFE_ZONES, SPRING_PRESETS } from '../constants';

export interface SceneB1Props {
  title?: string;
  accentText?: string;
}

const ITEMS = [0, 1, 2, 3, 4];

/**
 * Modular Scene B1 — Hook Iniziale (project_01)
 * Anima 5 gatti (t=0.6s, frame 18+) e poi 5 topi (t=2.2s, frame 66+) sincronizzati al parlato.
 */
export const SceneB1: React.FC<SceneB1Props> = ({
  title = '5 Gatti dentro',
  accentText = '5 Topi',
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

  const visibility = enter * (1 - exit);
  const arrowPop = spring({
    frame: Math.max(0, frame - 52),
    fps,
    config: SPRING_PRESETS.snappy,
  });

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
          maxWidth: 780,
          opacity: visibility,
          transform: `translateY(${(1 - enter) * 26 - exit * 16}px) scale(${0.95 + enter * 0.05})`,
          background: COLORS.cardSurfaceGradient,
          border: `1.5px solid ${COLORS.cardBorder}`,
          borderRadius: 34,
          padding: '22px 28px',
          textAlign: 'center',
          boxShadow: '0 20px 48px rgba(0, 0, 0, 0.55)',
        }}
      >
        <div
          style={{
            fontFamily: FONTS.headingItalic,
            fontStyle: 'italic',
            fontSize: isVertical ? 38 : 34,
            fontWeight: 800,
            color: COLORS.textPrimary,
            letterSpacing: '-0.02em',
          }}
        >
          {title}{' '}
          <span style={{ color: COLORS.accent, textShadow: `0 0 14px ${COLORS.accentGlow}` }}>
            {accentText}
          </span>
        </div>

        <div
          style={{
            height: 2,
            margin: '14px auto',
            width: '88%',
            background: `linear-gradient(90deg, transparent 0%, ${COLORS.accent} 50%, transparent 100%)`,
          }}
        />

        {/* Riga animata: 5 Gatti -> 5 Topi sincronizzata al parlato */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 14,
            flexWrap: 'wrap',
          }}
        >
          {/* 5 Gatti (pop-in sequenziale da frame 18) */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            {ITEMS.map((i) => {
              const pop = spring({
                frame: Math.max(0, frame - (18 + i * 4)),
                fps,
                config: SPRING_PRESETS.snappy,
              });
              return (
                <div
                  key={`cat-${i}`}
                  style={{
                    opacity: pop,
                    transform: `scale(${0.4 + pop * 0.6}) translateY(${(1 - pop) * 12}px)`,
                    display: 'inline-flex',
                    padding: 6,
                    borderRadius: 10,
                    backgroundColor: 'rgba(255, 214, 10, 0.16)',
                    border: `1px solid ${COLORS.cardBorder}`,
                  }}
                >
                  <Cat size={32} color={COLORS.accent} strokeWidth={2.4} />
                </div>
              );
            })}
          </div>

          <div
            style={{
              opacity: arrowPop,
              transform: `scale(${0.5 + arrowPop * 0.5}) translateX(${(1 - arrowPop) * -10}px)`,
              display: 'inline-flex',
            }}
          >
            <ArrowRight size={28} color={COLORS.textPrimary} strokeWidth={2.8} />
          </div>

          {/* 5 Topi (pop-in sequenziale da frame 64 su "cinque topi") */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            {ITEMS.map((i) => {
              const pop = spring({
                frame: Math.max(0, frame - (64 + i * 4)),
                fps,
                config: SPRING_PRESETS.snappy,
              });
              return (
                <div
                  key={`rat-${i}`}
                  style={{
                    opacity: pop,
                    transform: `scale(${0.4 + pop * 0.6}) translateY(${(1 - pop) * 12}px)`,
                    display: 'inline-flex',
                    padding: 6,
                    borderRadius: 10,
                    backgroundColor: 'rgba(255, 255, 255, 0.10)',
                    border: '1px solid rgba(255, 255, 255, 0.25)',
                  }}
                >
                  <Rat size={32} color={COLORS.textPrimary} strokeWidth={2.4} />
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
