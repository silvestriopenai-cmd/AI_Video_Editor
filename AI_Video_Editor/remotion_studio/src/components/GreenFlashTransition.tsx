import React from 'react';
import { AbsoluteFill, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { COLORS, SPRING_PRESETS } from '../constants';

/**
 * Signature Transition da styleguide.md:
 * Green Neon Light Leak / Flash (6-10 frame) con blend screen.
 */
export const GreenFlashTransition: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const rise = spring({
    frame,
    fps,
    config: SPRING_PRESETS.snappy,
  });

  const decay = spring({
    frame: Math.max(0, frame - 3),
    fps,
    config: SPRING_PRESETS.smooth,
  });

  const intensity = Math.max(0, Math.min(1, rise * (1 - decay) * 1.15));

  if (intensity <= 0.01) {
    return null;
  }

  return (
    <AbsoluteFill
      style={{
        pointerEvents: 'none',
        mixBlendMode: 'screen',
        opacity: intensity * 0.78,
        background: `radial-gradient(circle at 50% 30%, ${COLORS.accentLight} 0%, ${COLORS.accent} 32%, transparent 78%)`,
      }}
    />
  );
};
