import React from 'react';
import {
  AbsoluteFill,
  Img,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { CUBAN, SPRING_PRESETS } from '../../constants';

/**
 * Transizione dall'occhio della scimmia -> farfalla NUEVAERA (senza testo)
 * -> volo della stessa farfalla dietro la scritta NUEVAERA sulla locandina.
 * Parte a frame 372 (12.40s globali) e dura 150 frame (5.00s).
 */
export const EyeToPosterReveal: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Fase 1 (0..22): ingresso portale scuro dentro l'occhio della scimmia
  const portalIn = spring({
    frame: Math.max(0, frame - 4),
    fps,
    config: { damping: 24, stiffness: 80, mass: 0.9 },
  });

  // Fase 2 (14..68): apparizione farfalla singola (senza scritta NUEVAERA)
  const butterflyIn = spring({
    frame: Math.max(0, frame - 14),
    fps,
    config: SPRING_PRESETS.smooth,
  });

  // Fase 3 (68..150): volo farfalla verso la posizione esatta dietro NUEVAERA + reveal locandina
  const flyToPoster = spring({
    frame: Math.max(0, frame - 68),
    fps,
    config: { damping: 22, stiffness: 52, mass: 1.15 },
  });

  const posterReveal = spring({
    frame: Math.max(0, frame - 74),
    fps,
    config: { damping: 24, stiffness: 56, mass: 1.1 },
  });

  // Lampo energetico al momento dell'aggancio della farfalla sulla locandina
  const lockFlashIn = spring({
    frame: Math.max(0, frame - 102),
    fps,
    config: { damping: 18, stiffness: 160, mass: 0.7 },
  });
  const lockFlashOut = spring({
    frame: Math.max(0, frame - 110),
    fps,
    config: { damping: 26, stiffness: 70, mass: 1.0 },
  });
  const lockFlash = Math.max(0, lockFlashIn - lockFlashOut);

  // Coordinate target esatte della farfalla su 1080x1920 (objectFit: 'cover' su 594x1024)
  const startX = 540;
  const startY = 960;
  const targetX = 537.2;
  const targetY = 279.4;

  const startSize = 540;
  const targetSize = 282;

  const currentX = startX + (targetX - startX) * flyToPoster;
  const currentY = startY + (targetY - startY) * flyToPoster;
  const currentSize = startSize + (targetSize - startSize) * flyToPoster;

  // Leggero battito d'ali continuo prima dell'aggancio finale
  const wingBeatAmp = 0.055 * (1 - flyToPoster * 0.85);
  const wingScaleX = 1 + Math.sin((frame / fps) * Math.PI * 5.2) * wingBeatAmp;
  const hoverY = Math.sin((frame / fps) * Math.PI * 2.4) * 9 * (1 - flyToPoster);

  const butterflyScale = (0.2 + 0.8 * butterflyIn) * (1 + lockFlash * 0.08);
  const posterScale = 1.08 - 0.08 * posterReveal;

  return (
    <AbsoluteFill style={{ overflow: 'hidden' }}>
      {/* Sfondo portale occhio (rosso cupo / nero) */}
      <AbsoluteFill
        style={{
          opacity: portalIn,
          background:
            'radial-gradient(circle at 50% 50%, #3b0408 0%, #150103 48%, #040001 100%)',
        }}
      />

      {/* Alone luminoso nell'occhio mentre vola la farfalla */}
      <AbsoluteFill
        style={{
          opacity: butterflyIn * (1 - posterReveal * 0.85) * 0.75,
          background: `radial-gradient(circle at 50% 50%, rgba(255, 65, 85, 0.35) 0%, rgba(255, 255, 255, 0.06) 28%, transparent 60%)`,
        }}
      />

      {/* Locandina senza farfalla che appare durante il volo */}
      <AbsoluteFill
        style={{
          opacity: posterReveal,
          transform: `scale(${posterScale})`,
          transformOrigin: '50% 18%',
        }}
      >
        <Img
          src={staticFile('tuku_taka/locandina_no_butterfly.jpg')}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
          }}
        />
      </AbsoluteFill>

      {/* La stessa farfalla che era nell'occhio vola e si posiziona esattamente su NUEVAERA */}
      <div
        style={{
          position: 'absolute',
          left: currentX - currentSize / 2,
          top: currentY - currentSize / 2 + hoverY,
          width: currentSize,
          height: currentSize,
          opacity: butterflyIn,
          transform: `scale(${butterflyScale * wingScaleX}, ${butterflyScale})`,
          transformOrigin: '50% 50%',
          filter: `drop-shadow(0 0 ${24 * (1 - flyToPoster * 0.65) + lockFlash * 28}px rgba(255, 255, 255, 0.9))`,
          pointerEvents: 'none',
        }}
      >
        <Img
          src={staticFile('tuku_taka/nuevaera_butterfly.png')}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'contain',
            translate: '0px -5px'
          }}
        />
      </div>

      {/* Mantiene la scritta NUEVAERA sempre sopra la farfalla */}
      <AbsoluteFill
        style={{
          opacity: posterReveal,
          transform: `scale(${posterScale})`,
          transformOrigin: '50% 18%',
          clipPath: 'inset(14.1% 27% 83.1% 27%)',
          mixBlendMode: 'lighten',
          pointerEvents: 'none',
        }}
      >
        <Img
          src={staticFile('tuku_taka/locandina_no_butterfly.jpg')}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
          }}
        />
      </AbsoluteFill>

      {/* Bagliore rapido all'arrivo sulla scritta NUEVAERA */}
      {lockFlash > 0.01 ? (
        <div
          style={{
            position: 'absolute',
            left: targetX - 240,
            top: targetY - 140,
            width: 480,
            height: 280,
            opacity: lockFlash * 0.65,
            background: `radial-gradient(circle at 50% 50%, #ffffff 0%, ${CUBAN.sun}44 40%, transparent 72%)`,
            mixBlendMode: 'screen',
            pointerEvents: 'none',
          }}
        />
      ) : null}

      {/* Vignetta iride dell'occhio nella fase iniziale */}
      <AbsoluteFill
        style={{
          opacity: Math.max(0, portalIn - posterReveal),
          boxShadow: 'inset 0 0 180px 70px rgba(0, 0, 0, 0.92)',
          pointerEvents: 'none',
        }}
      />
    </AbsoluteFill>
  );
};
