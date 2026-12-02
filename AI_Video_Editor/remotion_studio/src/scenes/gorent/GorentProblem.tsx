import React from 'react';
import {
  AbsoluteFill,
  OffthreadVideo,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { COLORS, FONTS, SAFE_ZONES, SPRING_PRESETS } from '../../constants';

export interface GorentProblemProps {
  headline?: string;
  subline?: string;
}

/**
 * Blocco 2: AGITAZIONE DEL PROBLEMA / ATTRITO (3.0s – 7.5s, 135 frame)
 * Ripresa reale aeroporto/coda a pieno schermo (02_airport_queue.mp4) + copy pulito.
 */
export const GorentProblem: React.FC<GorentProblemProps> = ({
  headline = '...non in fila al banco del noleggio.',
  subline = 'Zero code. Zero sorprese.',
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

  const subPop = spring({
    frame: Math.max(0, frame - 20),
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
        src={staticFile('gorent_spot_bozza/02_airport_queue.mp4')}
        muted
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
        }}
      />

      <AbsoluteFill
        style={{
          background:
            'linear-gradient(180deg, rgba(18,6,6,0.32) 0%, rgba(18,6,6,0.58) 55%, rgba(0,0,0,0.75) 100%)',
        }}
      />

      <AbsoluteFill
        style={{
          justifyContent: 'flex-end',
          alignItems: 'center',
          paddingTop: safeZone.top,
          paddingBottom: safeZone.bottom + 60,
          paddingLeft: safeZone.left,
          paddingRight: safeZone.right,
          opacity: visibility,
        }}
      >
        <div
          style={{
            width: '100%',
            maxWidth: 780,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 24,
            textAlign: 'center',
          }}
        >
          <div
            style={{
              fontFamily: FONTS.heading,
              fontSize: isVertical ? 58 : 48,
              fontWeight: 900,
              lineHeight: 1.12,
              letterSpacing: '-0.025em',
              color: COLORS.textPrimary,
              textShadow: '0 6px 26px rgba(0, 0, 0, 0.90)',
              transform: `translateY(${(1 - enter) * 26}px)`,
            }}
          >
            {headline}
          </div>

          <div
            style={{
              display: 'inline-flex',
              padding: '12px 28px',
              borderRadius: 999,
              backgroundColor: COLORS.accent,
              color: COLORS.textOnAccent,
              fontFamily: FONTS.heading,
              fontSize: isVertical ? 30 : 26,
              fontWeight: 800,
              boxShadow: `0 0 24px ${COLORS.accentGlow}`,
              opacity: subPop,
              transform: `scale(${0.86 + subPop * 0.14})`,
            }}
          >
            {subline}
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
