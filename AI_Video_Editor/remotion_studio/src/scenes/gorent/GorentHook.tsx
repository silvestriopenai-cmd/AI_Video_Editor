import React from 'react';
import { Compass } from 'lucide-react';
import {
  AbsoluteFill,
  OffthreadVideo,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { COLORS, FONTS, SAFE_ZONES, SPRING_PRESETS } from '../../constants';

export interface GorentHookProps {
  headline?: string;
}

/**
 * Blocco 1: HOOK VISIVO & PATTERN INTERRUPT (0.0s – 3.0s)
 * Ripresa reale a pieno schermo (01_drone_car.mp4) + copy pulito.
 */
export const GorentHook: React.FC<GorentHookProps> = ({
  headline = 'La tua vacanza inizia qui...',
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

  const subEnter = spring({
    frame: Math.max(0, frame - 8),
    fps,
    config: SPRING_PRESETS.smooth,
  });

  const exit = spring({
    frame: Math.max(0, frame - Math.max(0, durationInFrames - 8)),
    fps,
    config: SPRING_PRESETS.snappy,
  });

  const visibility = enter * (1 - exit);

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.bgDark }}>
      <OffthreadVideo
        src={staticFile('gorent_spot_bozza/01_drone_car.mp4')}
        muted
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
        }}
      />

      {/* Scrim cinematografico per leggibilità testi */}
      <AbsoluteFill
        style={{
          background:
            'linear-gradient(180deg, rgba(0,0,0,0.28) 0%, rgba(0,0,0,0.48) 55%, rgba(0,0,0,0.68) 100%)',
        }}
      />

      <AbsoluteFill
        style={{
          justifyContent: 'center',
          alignItems: 'center',
          paddingTop: safeZone.top,
          paddingBottom: safeZone.bottom,
          paddingLeft: safeZone.left,
          paddingRight: safeZone.right,
          opacity: visibility,
        }}
      >
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            textAlign: 'center',
            gap: 22,
          }}
        >
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 10,
              padding: '10px 22px',
              borderRadius: 999,
              backgroundColor: COLORS.accent,
              color: COLORS.textOnAccent,
              transform: `scale(${0.8 + enter * 0.2})`,
              boxShadow: `0 0 28px ${COLORS.accentGlow}`,
            }}
          >
            <Compass size={22} strokeWidth={2.6} />
            <span
              style={{
                fontFamily: FONTS.mono,
                fontSize: 22,
                fontWeight: 700,
                letterSpacing: '0.04em',
              }}
            >
              GORENT
            </span>
          </div>

          <h1
            style={{
              margin: 0,
              fontFamily: FONTS.heading,
              fontSize: isVertical ? 76 : 64,
              fontWeight: 900,
              lineHeight: 1.08,
              letterSpacing: '-0.03em',
              color: COLORS.textPrimary,
              textShadow: '0 8px 32px rgba(0, 0, 0, 0.85)',
              transform: `translateY(${(1 - subEnter) * 32}px) scale(${0.94 + subEnter * 0.06})`,
            }}
          >
            La tua vacanza{' '}
            <span style={{ color: COLORS.accent, textShadow: `0 0 24px ${COLORS.accentGlow}` }}>
              inizia qui...
            </span>
          </h1>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
