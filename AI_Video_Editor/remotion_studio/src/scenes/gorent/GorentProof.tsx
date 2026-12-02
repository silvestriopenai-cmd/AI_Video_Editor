import React from 'react';
import { BadgeCheck, Headphones, Sparkles } from 'lucide-react';
import {
  AbsoluteFill,
  OffthreadVideo,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { COLORS, FONTS, SAFE_ZONES, SPRING_PRESETS } from '../../constants';

export interface GorentProofProps {
  title?: string;
}

const BADGES = [
  { label: 'Flotta sempre nuova', Icon: Sparkles, delay: 0 },
  { label: 'Assistenza locale h24', Icon: Headphones, delay: 10 },
  { label: 'Nessun costo nascosto', Icon: BadgeCheck, delay: 20 },
];

/**
 * Blocco 4: PROVA & RASSICURAZIONE / RIDUZIONE DEL RISCHIO (14.0s – 18.5s, 135 frame)
 * Ripresa reale guida serena a pieno schermo (04_driving_pov.mp4) + 3 badge rassicurazione.
 */
export const GorentProof: React.FC<GorentProofProps> = ({
  title = 'Viaggia senza pensieri',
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

  const exit = spring({
    frame: Math.max(0, frame - Math.max(0, durationInFrames - 8)),
    fps,
    config: SPRING_PRESETS.snappy,
  });

  const visibility = enter * (1 - exit);

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.bgDark }}>
      <OffthreadVideo
        src={staticFile('gorent_spot_bozza/04_driving_pov.mp4')}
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
            'linear-gradient(180deg, rgba(0,0,0,0.22) 0%, rgba(0,0,0,0.45) 50%, rgba(0,0,0,0.75) 100%)',
        }}
      />

      <AbsoluteFill
        style={{
          justifyContent: 'flex-end',
          alignItems: 'center',
          paddingTop: safeZone.top,
          paddingBottom: safeZone.bottom + 30,
          paddingLeft: safeZone.left,
          paddingRight: safeZone.right,
          opacity: visibility,
        }}
      >
        <div
          style={{
            width: '100%',
            maxWidth: 760,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 18,
          }}
        >
          <div
            style={{
              fontFamily: FONTS.heading,
              fontSize: isVertical ? 50 : 42,
              fontWeight: 900,
              textAlign: 'center',
              color: COLORS.textPrimary,
              letterSpacing: '-0.02em',
              textShadow: '0 6px 24px rgba(0, 0, 0, 0.90)',
              transform: `translateY(${(1 - enter) * 22}px)`,
            }}
          >
            {title}
          </div>

          <div
            style={{
              width: '100%',
              display: 'flex',
              flexDirection: 'column',
              gap: 14,
            }}
          >
            {BADGES.map((b) => {
              const BadgeIcon = b.Icon;
              const pop = spring({
                frame: Math.max(0, frame - b.delay),
                fps,
                config: SPRING_PRESETS.snappy,
              });
              return (
                <div
                  key={b.label}
                  style={{
                    opacity: pop,
                    transform: `translateX(${(1 - pop) * -32}px) scale(${0.92 + pop * 0.08})`,
                    background: 'rgba(13, 11, 7, 0.78)',
                    border: `1.5px solid ${COLORS.cardBorder}`,
                    borderRadius: 22,
                    padding: '18px 24px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 16,
                    boxShadow: '0 14px 36px rgba(0, 0, 0, 0.55)',
                  }}
                >
                  <div
                    style={{
                      width: 48,
                      height: 48,
                      borderRadius: 14,
                      backgroundColor: 'rgba(255, 214, 10, 0.18)',
                      border: `1px solid ${COLORS.accent}`,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                    }}
                  >
                    <BadgeIcon size={26} color={COLORS.accent} strokeWidth={2.5} />
                  </div>
                  <span
                    style={{
                      fontFamily: FONTS.heading,
                      fontSize: isVertical ? 30 : 26,
                      fontWeight: 800,
                      color: COLORS.textPrimary,
                    }}
                  >
                    {b.label}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
