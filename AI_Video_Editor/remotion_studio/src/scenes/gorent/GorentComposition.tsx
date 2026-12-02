import React from 'react';
import {
  AbsoluteFill,
  Audio,
  Sequence,
  spring,
  staticFile,
  useVideoConfig,
} from 'remotion';
import { COLORS } from '../../constants';
import { GorentCTA } from './GorentCTA';
import { GorentHook } from './GorentHook';
import { GorentProblem } from './GorentProblem';
import { GorentProof } from './GorentProof';
import { GorentSolution } from './GorentSolution';

/**
 * Composizione modulare Commercial Ads: Gorent Spot Bozza
 * Sincronizzata frame-accurata con gorent_voice.mp3 (9.659s = 290 frame @ 30fps):
 * 1. Hook:     0.000s –  1.785s (  0 –  54)
 * 2. Problem:  1.785s –  3.900s ( 54 – 117)
 * 3. Solution: 3.900s –  5.766s (117 – 173)
 * 4. Proof:    5.766s –  7.349s (173 – 220)
 * 5. CTA:      7.349s –  9.659s (220 – 290)
 */
const TRANSITION_FRAMES = [54, 117, 173, 220];

export const GorentComposition: React.FC = () => {
  const { fps, durationInFrames } = useVideoConfig();

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.bgDark }}>
      {/* Voiceover Italiano (volume prioritario 1.0) */}
      <Audio src={staticFile('audio/gorent_voice.mp3')} volume={1.0} />

      {/* Musica di sottofondo (ducking 0.15 + fade-out negli ultimi 2 secondi) */}
      <Audio
        src={staticFile('audio/gorent_music.mp3')}
        volume={(frame) => {
          const fadeOutStart = Math.max(0, durationInFrames - fps * 2);
          if (frame < fadeOutStart) {
            return 0.15;
          }
          const fadeOut = spring({
            frame: frame - fadeOutStart,
            fps,
            config: { damping: 30, stiffness: 60, mass: 1.5 },
          });
          return 0.15 * Math.max(0, 1 - fadeOut);
        }}
      />

      {/* SFX Whoosh sugli stacchi tra le scene */}
      {TRANSITION_FRAMES.map((tFrame) => (
        <Sequence key={`whoosh-${tFrame}`} from={Math.max(0, tFrame - 4)} durationInFrames={16}>
          <Audio src={staticFile('audio/whoosh.mp3')} volume={0.35} />
        </Sequence>
      ))}

      <Sequence name="1. Hook (0.00s - 1.79s)" from={0} durationInFrames={54}>
        <GorentHook />
      </Sequence>

      <Sequence name="2. Problem (1.79s - 3.90s)" from={54} durationInFrames={63}>
        <GorentProblem />
      </Sequence>

      <Sequence name="3. Solution (3.90s - 5.77s)" from={117} durationInFrames={56}>
        <GorentSolution />
      </Sequence>

      <Sequence name="4. Proof (5.77s - 7.35s)" from={173} durationInFrames={47}>
        <GorentProof />
      </Sequence>

      <Sequence name="5. CTA (7.35s - 9.66s)" from={220} durationInFrames={70}>
        <GorentCTA />
      </Sequence>
    </AbsoluteFill>
  );
};
