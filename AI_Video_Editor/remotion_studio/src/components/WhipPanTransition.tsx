import React from 'react';
import { AbsoluteFill, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { COLORS, SPRING_PRESETS } from '../constants';

/**
 * Signature Transition da styleguide.md:
 * Whip Pan / Horizontal Motion Blur rapido (5-7 frame) sugli stacchi energici.
 */
export const WhipPanTransition: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enter = spring({
    frame,
    fps,
    config: SPRING_PRESETS.snappy,
  });

  const decay = spring({
    frame: Math.max(0, frame - 2),
    fps,
    config: SPRING_PRESETS.snappy,
  });

  const strength = Math.max(0, Math.min(1, enter * (1 - decay) * 1.4));

  if (strength <= 0.02) {
    return null;
  }

  return (
    <AbsoluteFill
      style={{
        pointerEvents: 'none',
        opacity: strength * 0.65,
        background: `linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.22) 35%, ${COLORS.accentGlow} 50%, rgba(255,255,255,0.22) 65%, transparent 100%)`,
        transform: `translateX(${(1 - enter) * -180 + decay * 220}px) scaleX(${1 + strength * 0.45})`,
      }}
    />
  );
};
