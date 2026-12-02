import React from 'react';
import { AbsoluteFill, Img, spring, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { SPRING_PRESETS } from '../constants';

/**
 * Logo "CUBA en Italia" in due atti con split netto (57%):
 *  1) Zoom su "CUBA" dalla "C" alla "A" con "en Italia" trasparente;
 *  2) "en Italia" diventa opaco e la camera scorre dalla "e" alla "a";
 *  3) Pull-back ed uscita verso il ballerino a 7.50s.
 */
export const CubaEnItaliaBanner: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const enter = spring({
    frame,
    fps,
    config: SPRING_PRESETS.snappy,
  });

  // 1) Carrellata C -> A (frame 4..32)
  const panCA = spring({
    frame: Math.max(0, frame - 4),
    fps,
    config: { damping: 22, stiffness: 82, mass: 0.9 },
  });

  // 2) Scende su "en Italia" (diventa opaco a frame 32), poi parte la carrellata e -> a (frame 39..64)
  const toBottom = spring({
    frame: Math.max(0, frame - 32),
    fps,
    config: { damping: 20, stiffness: 120, mass: 0.75 },
  });
  const panEA = spring({
    frame: Math.max(0, frame - 39),
    fps,
    config: { damping: 22, stiffness: 80, mass: 0.9 },
  });

  // 3) Pull-back finale (frame 62..74) e fade-out pulito (frame 70..78)
  const pullOut = spring({
    frame: Math.max(0, frame - 62),
    fps,
    config: { damping: 22, stiffness: 90, mass: 0.85 },
  });

  const exitStart = Math.max(0, durationInFrames - 8);
  const exit = spring({
    frame: Math.max(0, frame - exitStart),
    fps,
    config: SPRING_PRESETS.snappy,
  });

  const visibility = Math.max(0, Math.min(1, enter)) * (1 - exit);

  // Posizione orizzontale (scale 1.85x lascia ampio margine a sinistra per "C" e "en"):
  const txTop = 220 + (-210 - 220) * panCA;
  const txBottom = 235 + (-215 - 235) * panEA;
  const txPan = txTop + (txBottom - txTop) * toBottom;
  const tx = txPan * (1 - pullOut);

  // Posizione verticale locale: riga alta (+65) -> riga bassa (-85) -> centro (0)
  const tyPan = 65 + (-85 - 65) * toBottom;
  const ty = tyPan * (1 - pullOut);

  // Zoom ~1.85x durante le due carrellate (ben leggibile senza tagli), poi pull-back a 1.0x
  const zoomPan = 1.9 - 0.08 * panCA;
  const scale = (zoomPan + (1.0 - zoomPan) * pullOut) * (0.9 + 0.1 * enter);

  // Opacità delle due righe: durante C->A "en Italia" è trasparente (0.14), poi diventa opaco (1.0)
  const topOpacity = 1 - 0.52 * toBottom * (1 - pullOut);
  const bottomOpacity = 0.14 + 0.86 * toBottom;

  const transformStyle = `scale(${scale}) translate(${tx}px, ${ty}px)`;

  return (
    <AbsoluteFill
      style={{
        pointerEvents: 'none',
        justifyContent: 'flex-start',
        alignItems: 'center',
        paddingTop: 310,
        opacity: visibility,
      }}
    >
      {/* Leggera vignetta scura dietro al logo durante le carrellate */}
      <AbsoluteFill
        style={{
          background: 'radial-gradient(circle at 50% 45%, rgba(0,0,0,0.42) 0%, rgba(0,0,0,0.68) 100%)',
          opacity: (1 - pullOut) * 0.85,
          zIndex: -1,
        }}
      />

      {/* Wrapper condiviso per allineamento pixel-perfect tra riga sopra e riga sotto */}
      <div
        style={{
          position: 'relative',
          width: 680,
          height: 370,
          transform: transformStyle,
          transformOrigin: '50% 35%',
          filter: 'drop-shadow(0 18px 34px rgba(0, 0, 0, 0.72))',
        }}
      >
        {/* Riga 1: solo lettere "CUBA" scontornate */}
        <Img
          src={staticFile('tuku_taka/cuba_top.png')}
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: 'auto',
            opacity: topOpacity,
          }}
        />

        {/* Riga 2: solo "en Italia" + stelline scontornate */}
        <Img
          src={staticFile('tuku_taka/en_italia_bottom.png')}
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: 'auto',
            opacity: bottomOpacity,
          }}
        />
      </div>
    </AbsoluteFill>
  );
};
