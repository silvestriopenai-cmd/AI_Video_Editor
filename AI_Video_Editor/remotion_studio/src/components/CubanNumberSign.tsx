import React from 'react';
import { AbsoluteFill, Img, spring, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { SPRING_PRESETS } from '../constants';

export interface CubanNumberSignProps {
  value?: string;
  /** Centro del badge (px, canvas 1080x1920) */
  centerX: number;
  centerY: number;
  /** Punto di origine animazione vicino al dito */
  tipX: number;
  /** Frame locale (della Sequence) in cui il badge esce */
  exitAtFrame: number;
}

const BADGE_W = 230;

/**
 * Grafica "28" stile CUBA en Italia generata con Gemini (PNG trasparente),
 * animata sopra il dito con spring() + micro-respiro continuo.
 */
export const CubanNumberSign: React.FC<CubanNumberSignProps> = ({
  centerX,
  centerY,
  exitAtFrame,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enter = spring({ frame, fps, config: SPRING_PRESETS.bouncy });
  const exit = spring({
    frame: Math.max(0, frame - exitAtFrame),
    fps,
    config: SPRING_PRESETS.snappy,
  });

  const visibility = Math.max(0, Math.min(1, enter)) * (1 - exit);
  const floatY = Math.sin((frame / fps) * Math.PI * 3.0) * 6;
  const wobble = (1 - enter) * -14 + Math.sin((frame / fps) * Math.PI * 2.0) * 2.2;
  const scale = (0.32 + enter * 0.68) * (1 - exit * 0.2);

  return (
    <AbsoluteFill style={{ pointerEvents: 'none', opacity: visibility }}>
      <div
        style={{
          position: 'absolute',
          left: centerX - BADGE_W / 2,
          top: centerY - 85 + floatY,
          width: BADGE_W,
          transform: `scale(${scale}) rotate(${wobble - 4}deg)`,
          transformOrigin: '50% 80%',
        }}
      >
        <Img
          src={staticFile('tuku_taka/badge_28.png')}
          style={{
            width: '100%',
            height: 'auto',
            filter: 'drop-shadow(0 14px 26px rgba(0, 0, 0, 0.65))',
            translate: '35.1px 98.9px'
          }}
        />
      </div>
    </AbsoluteFill>
  );
};
