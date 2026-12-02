import React from 'react';
import {
  AbsoluteFill,
  Audio,
  OffthreadVideo,
  Sequence,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { CubaEnItaliaBanner } from '../components/CubaEnItaliaBanner';
import { EyeToPosterReveal } from './tuku/EyeToPosterReveal';
import { TukuOutro } from './tuku/TukuOutro';

/**
 * 1. Intro parlata: 0.00s – 5.00s (frame 0..150)
 * 2. Ballo Tuku Taka: 5.00s – 12.40s (frame 150..372)
 * 3. Scimmia faccia buffa -> macro occhio (Kling 3.0 Turbo): 12.40s – 15.43s (frame 372..463)
 * 4. Pupilla -> Farfalla -> Locandina: 15.00s – 19.67s (frame 450..590)
 */
export const TUKU_INTRO_FRAMES = 150;
export const MUSIC_START_FRAME = 74;
const DANCE_VIDEO_OFFSET = TUKU_INTRO_FRAMES - MUSIC_START_FRAME; // 76 frame (2.53s)
export const TUKU_DANCE_FRAMES = 222; // 150..372 (fino a 12.40s esatti)
export const KLING_START_FRAME = 372; // 12.40s globali
export const KLING_FRAMES = 91; // 3.03s @ 30fps
export const EYE_REVEAL_START_FRAME = 450; // entra nella pupilla negli ultimi 13 frame di Kling
export const EYE_REVEAL_FRAMES = 140; // 4.67s per farfalla -> locandina
export const TUKU_TOTAL_FRAMES = EYE_REVEAL_START_FRAME + EYE_REVEAL_FRAMES;

const DanceClip: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const reveal = spring({ frame, fps, config: { damping: 22, stiffness: 110, mass: 0.85 } });
  const flashIn = spring({ frame, fps, config: { damping: 16, stiffness: 220, mass: 0.6 } });
  const flashOut = spring({
    frame: Math.max(0, frame - 4),
    fps,
    config: { damping: 22, stiffness: 90, mass: 0.9 },
  });
  const lensFlash = Math.max(0, flashIn - flashOut);
  const introScale = 1.12 - 0.12 * Math.min(1, reveal);

  // Transizioni camera fluide:
  // 0..75 (5.00s-7.50s):    Logo CUBA en Italia + Duo
  // 75..125 (7.50s-9.17s):  Tu (sinistra)
  // 125..222 (9.17s-12.40s): Scimmia (stesso secondo di prima)
  const toHim = spring({
    frame: Math.max(0, frame - 75),
    fps,
    config: { damping: 24, stiffness: 55, mass: 1.3 },
  });
  const toMonkey = spring({
    frame: Math.max(0, frame - 125),
    fps,
    config: { damping: 24, stiffness: 55, mass: 1.3 },
  });

  // Duo base (1.24, 0, -8) -> Him (1.50, +16, -6) -> Monkey (1.72, -17, -19)
  const s1 = 1.24 + (1.5 - 1.24) * toHim;
  const camScale = s1 + (1.72 - s1) * toMonkey;

  const tx1 = 0.0 + (16.0 - 0.0) * toHim;
  const txPct = tx1 + (-17.0 - tx1) * toMonkey;

  const ty1 = -8.0 + (-6.0 - -8.0) * toHim;
  const tyPct = ty1 + (-19.0 - ty1) * toMonkey;

  // Micro-movimento handheld realistico (clampato entro il margine sicuro)
  const handX = Math.sin((frame / fps) * Math.PI * 1.7) * 0.45;
  const handY = Math.cos((frame / fps) * Math.PI * 2.1) * 0.45;

  return (
    <AbsoluteFill style={{ backgroundColor: '#000000', overflow: 'hidden' }}>
      <AbsoluteFill
        style={{
          opacity: Math.min(1, reveal),
          transform: `scale(${introScale})`,
          overflow: 'hidden',
        }}
      >
        <AbsoluteFill
          style={{
            transform: `scale(${camScale}) translate(${txPct + handX}%, ${tyPct + handY}%)`,
            transformOrigin: '50% 50%',
          }}
        >
          <OffthreadVideo
            src={staticFile('tuku_taka/dance_with_monkey.mp4')}
            trimBefore={DANCE_VIDEO_OFFSET}
            muted
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
            }}
          />
        </AbsoluteFill>
      </AbsoluteFill>

      {/* Logo animato "CUBA en Italia" */}
      <Sequence from={0} durationInFrames={78} layout="none">
        <CubaEnItaliaBanner />
      </Sequence>

      {/* Bagliore rapido stile lente/flash in ingresso tra clip 1 e clip 2 */}
      {lensFlash > 0.01 ? (
        <AbsoluteFill
          style={{
            opacity: lensFlash * 0.55,
            background:
              'radial-gradient(circle at 50% 45%, rgba(255, 255, 255, 0.95) 0%, rgba(220, 30, 40, 0.45) 45%, transparent 80%)',
            mixBlendMode: 'screen',
            pointerEvents: 'none',
          }}
        />
      ) : null}
    </AbsoluteFill>
  );
};

const MonkeyEyeKlingClip: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Negli ultimi 15 frame spinge leggermente dentro la pupilla nera prima della farfalla
  const pupilDive = spring({
    frame: Math.max(0, frame - 76),
    fps,
    config: { damping: 20, stiffness: 90, mass: 0.9 },
  });
  const scale = 1 + 2.2 * pupilDive;

  return (
    <AbsoluteFill style={{ backgroundColor: '#000000', overflow: 'hidden' }}>
      <OffthreadVideo
        src={staticFile('tuku_taka/monkey_eye_kling.mp4')}
        muted
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          transform: `scale(${scale})`,
          transformOrigin: '50% 48%',
        }}
      />
    </AbsoluteFill>
  );
};

export const TukuTakaComposition: React.FC = () => {
  const { fps } = useVideoConfig();

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#000000'
      }}
    >
      {/* Unica traccia musicale continua: parte a frame 74 ("para bailar tutti insieme") */}
      <Sequence from={MUSIC_START_FRAME} durationInFrames={TUKU_TOTAL_FRAMES - MUSIC_START_FRAME}>
        <Audio
          src={staticFile('tuku_taka/tuku_music.mp3')}
          loop
          volume={(f) => {
            const introFade = spring({
              frame: f,
              fps,
              config: { damping: 30, stiffness: 32, mass: 1.5 },
            });
            const danceStartLocal = TUKU_INTRO_FRAMES - MUSIC_START_FRAME;
            const swell =
              f >= danceStartLocal - 10
                ? spring({
                    frame: f - (danceStartLocal - 10),
                    fps,
                    config: { damping: 28, stiffness: 45, mass: 1.4 },
                  })
                : 0;
            const totalAudioFrames = TUKU_TOTAL_FRAMES - MUSIC_START_FRAME;
            const outroFade =
              f >= totalAudioFrames - 36
                ? spring({
                    frame: f - (totalAudioFrames - 36),
                    fps,
                    config: { damping: 28, stiffness: 45, mass: 1.2 },
                  })
                : 0;
            return (0.22 * Math.min(1, introFade) + 0.78 * Math.min(1, swell)) * (1 - Math.min(1, outroFade));
          }}
        />
      </Sequence>

      <Sequence name="1. Intro voce + 28 + drink" from={0} durationInFrames={TUKU_INTRO_FRAMES}>
        <TukuOutro isOpening />
      </Sequence>

      <Sequence name="2. Ballo Tuku Taka" from={TUKU_INTRO_FRAMES} durationInFrames={TUKU_DANCE_FRAMES}>
        <DanceClip />
      </Sequence>

      <Sequence
        name="3. Scimmia faccia buffa -> occhio (Kling)"
        from={KLING_START_FRAME}
        durationInFrames={KLING_FRAMES}
      >
        <MonkeyEyeKlingClip />
      </Sequence>

      <Sequence
        name="4. Pupilla -> Farfalla -> Locandina"
        from={EYE_REVEAL_START_FRAME}
        durationInFrames={EYE_REVEAL_FRAMES}
      >
        <EyeToPosterReveal />
      </Sequence>
    </AbsoluteFill>
  );
};
