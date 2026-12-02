import React from 'react';
import { AbsoluteFill, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { COLORS, FONTS, SAFE_ZONES, SPRING_PRESETS } from '../constants';

export interface DarkInfoCardProps {
  title: string;
  accentText?: string;
  subtitle?: string;
  footer?: string;
  icon?: React.ReactNode;
  position?: 'top' | 'bottom';
}

/**
 * Signature Dark Info Card calibrata sulle reference GreenTheory:
 * - Rettangolo super-arrotondato con gradiente nero -> verde bosco scuro
 * - Titolo bold italic + dato chiave verde neon
 * - Linea divisoria verde neon sfumata + riga footer con icona lucide-react
 */
export const DarkInfoCard: React.FC<DarkInfoCardProps> = ({
  title,
  accentText,
  subtitle,
  footer,
  icon,
  position = 'bottom',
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
  const translateY = (1 - enter) * 24 - exit * 16;
  const isTop = position === 'top';

  return (
    <AbsoluteFill
      style={{
        pointerEvents: 'none',
        justifyContent: isTop ? 'flex-start' : 'flex-end',
        alignItems: 'center',
        paddingTop: isTop ? safeZone.top : 0,
        paddingBottom: isTop ? 0 : safeZone.bottom,
        paddingLeft: safeZone.left,
        paddingRight: safeZone.right,
      }}
    >
      <div
        style={{
          width: '100%',
          maxWidth: 740,
          opacity: visibility,
          transform: `translateY(${translateY}px) scale(${0.95 + enter * 0.05})`,
          background: COLORS.cardSurfaceGradient,
          border: `1.5px solid ${COLORS.cardBorder}`,
          borderRadius: 34,
          padding: '24px 32px',
          textAlign: 'center',
          boxShadow: '0 20px 48px rgba(0, 0, 0, 0.55)',
        }}
      >
        <div
          style={{
            fontFamily: FONTS.headingItalic,
            fontStyle: 'italic',
            fontSize: isVertical ? 40 : 36,
            fontWeight: 800,
            color: COLORS.textPrimary,
            lineHeight: 1.18,
            letterSpacing: '-0.02em',
          }}
        >
          {title}{' '}
          {accentText ? (
            <span
              style={{
                color: COLORS.accent,
                textShadow: `0 0 14px ${COLORS.accentGlow}`,
              }}
            >
              {accentText}
            </span>
          ) : null}
        </div>

        {subtitle ? (
          <div
            style={{
              marginTop: 6,
              fontFamily: FONTS.heading,
              fontSize: isVertical ? 24 : 22,
              fontWeight: 600,
              color: COLORS.textSecondary,
            }}
          >
            {subtitle}
          </div>
        ) : null}

        {footer ? (
          <>
            <div
              style={{
                height: 2,
                margin: '14px auto',
                width: '85%',
                background: `linear-gradient(90deg, transparent 0%, ${COLORS.accent} 50%, transparent 100%)`,
                boxShadow: `0 0 10px ${COLORS.accentGlow}`,
              }}
            />
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 10,
                fontFamily: FONTS.heading,
                fontSize: isVertical ? 26 : 24,
                fontWeight: 700,
                color: COLORS.textPrimary,
              }}
            >
              {icon}
              <span>{footer}</span>
            </div>
          </>
        ) : null}
      </div>
    </AbsoluteFill>
  );
};
