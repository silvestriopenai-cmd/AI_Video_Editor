import React from 'react';
import {
  AbsoluteFill,
  OffthreadVideo,
  Sequence,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { CubanNumberSign } from '../../components/CubanNumberSign';
import { DrinkAndMusic } from '../../components/DrinkAndMusic';
import { CUBAN, SPRING_PRESETS } from '../../constants';

/**
 * Finale con la voce ("Nos vemos el día 28 para bailar, tutti insieme").
 * Timing dalla trascrizione Whisper (secondi nel clip -> frame locali @30fps):
 *  - "28"             1.94–2.46s  -> frame  58–74   (dito alzato da ~frame 64)
 *  - "bailar"         3.12–3.66s  -> frame  94–110
 *  - "tutti insieme"  3.76–4.46s  -> frame 113–134
 */
export interface TukuOutroProps {
  /** Se true (clip iniziale), mostra subito il video senza tendina da nero */
  isOpening?: boolean;
}

export const TukuOutro: React.FC<TukuOutroProps> = ({ isOpening = false }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Ingresso animato solo se usato come stacco successivo
  const reveal = isOpening ? 1 : spring({ frame, fps, config: SPRING_PRESETS.heavy });
  const revealPct = (1 - Math.min(1, reveal)) * 100;
  const showEdge = !isOpening && reveal < 0.985;

  return (
    <AbsoluteFill style={{ backgroundColor: '#000' }}>
      <AbsoluteFill style={{ clipPath: `inset(${revealPct}% 0 0 0)` }}>
        <OffthreadVideo
          src={staticFile('tuku_taka/outro_cine.mp4')}
          volume={1}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />

        {/* "28" sopra il dito */}
        <Sequence from={56} durationInFrames={44} layout="none">
          <CubanNumberSign value="28" centerX={850} centerY={830} tipX={985} exitAtFrame={36} />
        </Sequence>

        {/* Pillola cubana "¡A BAILAR! TUTTI INSIEME" con drink ed equalizer nella safe zone inferiore */}
        <Sequence from={92} durationInFrames={58} layout="none">
          <DrinkAndMusic exitAtFrame={48} />
        </Sequence>
      </AbsoluteFill>

      {showEdge ? (
        <div
          style={{
            position: 'absolute',
            left: 0,
            right: 0,
            top: `${revealPct}%`,
            height: 26,
            background: `linear-gradient(90deg, ${CUBAN.turquoise} 0%, ${CUBAN.sun} 50%, ${CUBAN.coral} 100%)`,
            boxShadow: `0 0 30px ${CUBAN.sun}`,
          }}
        />
      ) : null}
    </AbsoluteFill>
  );
};
