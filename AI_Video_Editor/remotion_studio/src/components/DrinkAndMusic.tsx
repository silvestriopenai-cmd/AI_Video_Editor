import React from 'react';
import { AbsoluteFill, Img, spring, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { SAFE_ZONES, SPRING_PRESETS } from '../constants';

export interface DrinkAndMusicProps {
  /** Frame locale (della Sequence) in cui esce */
  exitAtFrame: number;
}

/**
 * Grafica "¡A BAILAR! TUTTI INSIEME" stile CUBA en Italia generata con Gemini (PNG trasparente),
 * animata nella Safe Zone inferiore con spring() + leggero battito a ritmo.
 */
export const DrinkAndMusic: React.FC<DrinkAndMusicProps> = ({ exitAtFrame }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enter = spring({ frame, fps, config: SPRING_PRESETS.bouncy });
  const exit = spring({
    frame: Math.max(0, frame - exitAtFrame),
    fps,
    config: SPRING_PRESETS.snappy,
  });

  const visibility = Math.max(0, Math.min(1, enter)) * (1 - exit);
  const floatY = Math.sin((frame / fps) * Math.PI * 2.8) * 5;
  const pulse = 1 + Math.sin((frame / fps) * Math.PI * 4.4) * 0.025;
  const swing = Math.sin((frame / fps) * Math.PI * 2.0) * 1.4;

  return (
    <AbsoluteFill
      style={{
        pointerEvents: 'none',
        justifyContent: 'flex-end',
        alignItems: 'center',
        paddingBottom: SAFE_ZONES.vertical9x16.bottom - 10,
        opacity: visibility,
      }}
    >
      <Img
        src={staticFile('tuku_taka/a_bailar_badge.png')}
        style={{
          width: 560,
          height: 'auto',
          transform: `translateY(${(1 - enter) * 44 + floatY - exit * 24}px) scale(${(0.55 + enter * 0.45) * pulse}) rotate(${(1 - enter) * -5 + swing}deg)`,
          filter: 'drop-shadow(0 16px 30px rgba(0, 0, 0, 0.7))',
          translate: '0px 89.3px'
        }}
      />
    </AbsoluteFill>
  );
};
