import React from 'react';
import { Globe, MousePointerClick } from 'lucide-react';
import {
  AbsoluteFill,
  OffthreadVideo,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { COLORS, FONTS, SAFE_ZONES, SPRING_PRESETS } from '../../constants';

export interface GorentCTAProps {
  ctaLabel?: string;
  contactText?: string;
}

/**
 * Blocco 5: CTA / END FRAME (18.5s – 22.0s, 105 frame)
 * Ripresa aerea finale reale (05_drone_outro.mp4) con leggero blur per far risaltare logo e CTA.
 */
export const GorentCTA: React.FC<GorentCTAProps> = ({
  ctaLabel = 'Prenota ora senza stress',
  contactText = 'gorent.it • @gorent_official',
}) => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  const isVertical = height > width;
  const safeZone = isVertical ? SAFE_ZONES.vertical9x16 : SAFE_ZONES.horizontal16x9;

  const logoEnter = spring({
    frame,
    fps,
    config: SPRING_PRESETS.snappy,
  });

  const ctaEnter = spring({
    frame: Math.max(0, frame - 10),
    fps,
    config: SPRING_PRESETS.snappy,
  });

  const cursorEnter = spring({
    frame: Math.max(0, frame - 12),
    fps,
    config: SPRING_PRESETS.smooth,
  });

  const clickDown = spring({
    frame: Math.max(0, frame - 24),
    fps,
    config: SPRING_PRESETS.snappy,
  });

  const clickRelease = spring({
    frame: Math.max(0, frame - 31),
    fps,
    config: SPRING_PRESETS.snappy,
  });

  const ripple = spring({
    frame: Math.max(0, frame - 25),
    fps,
    config: SPRING_PRESETS.heavy,
  });

  const pressCompression = Math.max(0, clickDown - clickRelease);

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.bgDark }}>
      <OffthreadVideo
        src={staticFile('gorent_spot_bozza/05_drone_outro.mp4')}
        muted
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          filter: 'blur(6px) brightness(0.65)',
          transform: 'scale(1.06)',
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
        }}
      >
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 28,
            textAlign: 'center',
          }}
        >
          <div
            style={{
              opacity: logoEnter,
              transform: `scale(${0.86 + logoEnter * 0.14})`,
              fontFamily: FONTS.heading,
              fontSize: isVertical ? 96 : 80,
              fontWeight: 900,
              letterSpacing: '0.06em',
              color: COLORS.textPrimary,
              textShadow: `0 6px 32px rgba(0, 0, 0, 0.85), 0 0 36px ${COLORS.accentGlow}`,
            }}
          >
            GO<span style={{ color: COLORS.accent }}>RENT</span>
          </div>

          <div style={{ position: 'relative', display: 'inline-flex', alignItems: 'center' }}>
            {frame >= 25 && ripple < 0.98 ? (
              <div
                style={{
                  position: 'absolute',
                  inset: -12,
                  borderRadius: 999,
                  border: `3px solid ${COLORS.accentLight}`,
                  opacity: (1 - ripple) * 0.85,
                  transform: `scale(${1 + ripple * 0.35})`,
                }}
              />
            ) : null}

            <div
              style={{
                opacity: ctaEnter,
                transform: `translateY(${(1 - ctaEnter) * 28}px) scale(${(0.9 + ctaEnter * 0.1) * (1 - pressCompression * 0.05)})`,
                background: COLORS.ctaGradient,
                borderRadius: 999,
                padding: '24px 44px',
                border: '2px solid rgba(255, 243, 176, 0.85)',
                boxShadow: `0 0 34px ${COLORS.accentGlow}, 0 14px 32px rgba(0, 0, 0, 0.55)`,
              }}
            >
              <span
                style={{
                  fontFamily: FONTS.heading,
                  fontSize: isVertical ? 36 : 32,
                  fontWeight: 900,
                  color: COLORS.textOnAccent,
                  letterSpacing: '-0.02em',
                }}
              >
                {ctaLabel}
              </span>
            </div>

            <div
              style={{
                position: 'absolute',
                right: -14,
                bottom: -24,
                opacity: cursorEnter,
                transform: `translate(${(1 - cursorEnter) * 40}px, ${(1 - cursorEnter) * 40 + pressCompression * 6}px) scale(${1 - pressCompression * 0.18})`,
                filter: 'drop-shadow(0 6px 14px rgba(0,0,0,0.65))',
              }}
            >
              <MousePointerClick
                size={52}
                color={COLORS.textPrimary}
                fill={COLORS.accent}
                strokeWidth={2.2}
              />
            </div>
          </div>

          <div
            style={{
              marginTop: 8,
              opacity: ctaEnter,
              display: 'inline-flex',
              alignItems: 'center',
              gap: 10,
              padding: '10px 22px',
              borderRadius: 999,
              backgroundColor: 'rgba(13, 11, 7, 0.78)',
              border: `1px solid ${COLORS.cardBorder}`,
            }}
          >
            <Globe size={20} color={COLORS.accent} strokeWidth={2.4} />
            <span
              style={{
                fontFamily: FONTS.mono,
                fontSize: 22,
                fontWeight: 600,
                color: COLORS.textSecondary,
              }}
            >
              {contactText}
            </span>
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
