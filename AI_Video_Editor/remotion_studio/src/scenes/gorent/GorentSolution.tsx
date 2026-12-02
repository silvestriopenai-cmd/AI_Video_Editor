import React from 'react';
import { Car, KeyRound, ShieldCheck } from 'lucide-react';
import {
  AbsoluteFill,
  OffthreadVideo,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { COLORS, FONTS, SAFE_ZONES, SPRING_PRESETS } from '../../constants';

export interface GorentSolutionProps {
  headline?: string;
}

const STEPS = [
  { num: '1', title: "Scegli l'auto", Icon: Car, delay: 0 },
  { num: '2', title: 'Prezzo trasparente', Icon: ShieldCheck, delay: 12 },
  { num: '3', title: 'Ritiro immediato', Icon: KeyRound, delay: 24 },
];

/**
 * Blocco 3: SOLUZIONE & FLUIDITÀ COGNITIVA (7.5s – 14.0s, 195 frame)
 * Ripresa reale chiavi/auto a pieno schermo (03_car_keys.mp4) + 3 step UI + copy.
 */
export const GorentSolution: React.FC<GorentSolutionProps> = ({
  headline = 'Con Gorent ritiri le chiavi e parti in 2 minuti.',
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

  const headlinePop = spring({
    frame: Math.max(0, frame - 26),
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
        src={staticFile('gorent_spot_bozza/03_car_keys.mp4')}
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
            'linear-gradient(180deg, rgba(0,0,0,0.28) 0%, rgba(0,0,0,0.52) 50%, rgba(0,0,0,0.78) 100%)',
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
            maxWidth: 780,
            display: 'flex',
            flexDirection: 'column',
            gap: 16,
          }}
        >
          {STEPS.map((step) => {
            const StepIcon = step.Icon;
            const s = spring({
              frame: Math.max(0, frame - step.delay),
              fps,
              config: SPRING_PRESETS.snappy,
            });
            return (
              <div
                key={step.num}
                style={{
                  opacity: s,
                  transform: `translateY(${(1 - s) * 24}px) scale(${0.94 + s * 0.06})`,
                  background: 'rgba(13, 11, 7, 0.78)',
                  border: `1.5px solid ${COLORS.cardBorder}`,
                  borderRadius: 22,
                  padding: '16px 22px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 18,
                  boxShadow: '0 14px 34px rgba(0, 0, 0, 0.50)',
                }}
              >
                <div
                  style={{
                    width: 50,
                    height: 50,
                    borderRadius: 14,
                    backgroundColor: COLORS.accent,
                    color: COLORS.textOnAccent,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                    boxShadow: `0 0 18px ${COLORS.accentGlow}`,
                  }}
                >
                  <StepIcon size={28} strokeWidth={2.5} />
                </div>
                <div
                  style={{
                    fontFamily: FONTS.heading,
                    fontSize: isVertical ? 32 : 28,
                    fontWeight: 800,
                    color: COLORS.textPrimary,
                  }}
                >
                  <span style={{ color: COLORS.accent }}>{step.num}.</span> {step.title}
                </div>
              </div>
            );
          })}

          <div
            style={{
              marginTop: 10,
              textAlign: 'center',
              fontFamily: FONTS.headingItalic,
              fontStyle: 'italic',
              fontSize: isVertical ? 42 : 36,
              fontWeight: 800,
              lineHeight: 1.15,
              color: COLORS.textPrimary,
              textShadow: '0 6px 24px rgba(0, 0, 0, 0.90)',
              opacity: headlinePop,
              transform: `translateY(${(1 - headlinePop) * 18}px)`,
            }}
          >
            {headline}
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
