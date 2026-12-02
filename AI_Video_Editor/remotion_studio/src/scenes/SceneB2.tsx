import React from 'react';
import { ArrowRight, BarChart3, Cat, Rat } from 'lucide-react';
import { AbsoluteFill, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { COLORS, FONTS, SAFE_ZONES, SPRING_PRESETS } from '../constants';

export interface SceneB2Props {
  title?: string;
}

/**
 * Modular Scene B2 — Full-Screen Grafico Gatti vs Topi su sfondo a quadrati (project_01)
 */
export const SceneB2: React.FC<SceneB2Props> = ({
  title = 'Gatti vs Topi',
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

  // Barre del grafico che salgono in sequenza a tempo con il parlato
  const catsBar = spring({
    frame: Math.max(0, frame - 24),
    fps,
    config: SPRING_PRESETS.smooth,
  });

  const ratsBar = spring({
    frame: Math.max(0, frame - 96),
    fps,
    config: SPRING_PRESETS.smooth,
  });

  const linkPop = spring({
    frame: Math.max(0, frame - 78),
    fps,
    config: SPRING_PRESETS.snappy,
  });

  const visibility = enter * (1 - exit);
  const gridShift = (frame * 0.6) % 64;
  const catsCount = Math.min(5, Math.round(catsBar * 5));
  const ratsCount = Math.min(5, Math.round(ratsBar * 5));
  const maxBarHeight = isVertical ? 380 : 280;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: COLORS.bgDark,
        opacity: visibility,
        overflow: 'hidden',
      }}
    >
      {/* Sfondo a quadrati (grid animata) */}
      <AbsoluteFill
        style={{
          backgroundImage: `
            linear-gradient(to right, rgba(255, 214, 10, 0.14) 1.5px, transparent 1.5px),
            linear-gradient(to bottom, rgba(255, 214, 10, 0.14) 1.5px, transparent 1.5px)
          `,
          backgroundSize: '64px 64px',
          backgroundPosition: `${gridShift}px ${gridShift}px`,
        }}
      />

      {/* Vignettatura morbida per profondità */}
      <AbsoluteFill
        style={{
          background:
            'radial-gradient(circle at 50% 45%, transparent 25%, rgba(13, 11, 7, 0.82) 100%)',
        }}
      />

      {/* Contenitore Grafico dentro le Safe Zones */}
      <AbsoluteFill
        style={{
          justifyContent: 'flex-start',
          alignItems: 'center',
          paddingTop: safeZone.top + 30,
          paddingBottom: safeZone.bottom + 140,
          paddingLeft: safeZone.left,
          paddingRight: safeZone.right,
        }}
      >
        {/* Header Grafico */}
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 12,
            padding: '10px 24px',
            borderRadius: 999,
            backgroundColor: 'rgba(255, 214, 10, 0.14)',
            border: `1.5px solid ${COLORS.cardBorder}`,
            transform: `translateY(${(1 - enter) * 20}px)`,
          }}
        >
          <BarChart3 size={28} color={COLORS.accent} strokeWidth={2.5} />
          <span
            style={{
              fontFamily: FONTS.headingItalic,
              fontStyle: 'italic',
              fontSize: isVertical ? 36 : 32,
              fontWeight: 800,
              color: COLORS.textPrimary,
              letterSpacing: '-0.02em',
            }}
          >
            {title}
          </span>
        </div>

        {/* Area Barre Grafico */}
        <div
          style={{
            marginTop: 48,
            width: '100%',
            maxWidth: 760,
            background: COLORS.cardSurfaceGradient,
            border: `1.5px solid ${COLORS.cardBorder}`,
            borderRadius: 34,
            padding: '36px 34px 30px',
            boxShadow: '0 24px 60px rgba(0, 0, 0, 0.65)',
            transform: `scale(${0.94 + enter * 0.06})`,
          }}
        >
          {/* Linee di riferimento orizzontali (0..5) */}
          <div
            style={{
              position: 'relative',
              height: maxBarHeight + 70,
              display: 'flex',
              alignItems: 'flex-end',
              justifyContent: 'space-around',
              borderBottom: `2px solid rgba(255, 255, 255, 0.25)`,
              paddingBottom: 12,
            }}
          >
            {/* Colonna 1: 5 Gatti */}
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                width: 190,
              }}
            >
              <div
                style={{
                  fontFamily: FONTS.mono,
                  fontSize: 44,
                  fontWeight: 700,
                  color: COLORS.accent,
                  marginBottom: 10,
                  textShadow: `0 0 16px ${COLORS.accentGlow}`,
                }}
              >
                {catsCount}
              </div>
              <div
                style={{
                  width: 130,
                  height: Math.max(24, catsBar * maxBarHeight),
                  borderRadius: '18px 18px 6px 6px',
                  background: COLORS.ctaGradient,
                  boxShadow: `0 0 28px ${COLORS.accentGlow}`,
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'flex-start',
                  alignItems: 'center',
                  paddingTop: 18,
                }}
              >
                <Cat size={46} color={COLORS.textOnAccent} strokeWidth={2.5} />
              </div>
            </div>

            {/* Connettore centrale ("=") */}
            <div
              style={{
                alignSelf: 'center',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: 6,
                opacity: linkPop,
                transform: `scale(${0.6 + linkPop * 0.4})`,
              }}
            >
              <div
                style={{
                  padding: '8px 14px',
                  borderRadius: 12,
                  backgroundColor: COLORS.accent,
                  color: COLORS.textOnAccent,
                  fontFamily: FONTS.mono,
                  fontSize: 22,
                  fontWeight: 700,
                }}
              >
                DICONO =
              </div>
              <ArrowRight size={34} color={COLORS.accent} strokeWidth={2.8} />
            </div>

            {/* Colonna 2: 5 Topi */}
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                width: 190,
              }}
            >
              <div
                style={{
                  fontFamily: FONTS.mono,
                  fontSize: 44,
                  fontWeight: 700,
                  color: COLORS.textPrimary,
                  marginBottom: 10,
                }}
              >
                {ratsCount}
              </div>
              <div
                style={{
                  width: 130,
                  height: Math.max(24, ratsBar * maxBarHeight),
                  borderRadius: '18px 18px 6px 6px',
                  background: 'linear-gradient(180deg, #FFFFFF 0%, #B8B2A2 100%)',
                  boxShadow: '0 0 24px rgba(255, 255, 255, 0.25)',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'flex-start',
                  alignItems: 'center',
                  paddingTop: 18,
                }}
              >
                <Rat size={46} color={COLORS.textOnAccent} strokeWidth={2.5} />
              </div>
            </div>
          </div>

          {/* Etichette Asse X */}
          <div
            style={{
              marginTop: 16,
              display: 'flex',
              justifyContent: 'space-around',
              fontFamily: FONTS.heading,
              fontSize: 28,
              fontWeight: 800,
            }}
          >
            <span style={{ color: COLORS.accent, width: 190, textAlign: 'center' }}>
              GATTI
            </span>
            <span style={{ width: 120 }} />
            <span style={{ color: COLORS.textPrimary, width: 190, textAlign: 'center' }}>
              TOPI
            </span>
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
