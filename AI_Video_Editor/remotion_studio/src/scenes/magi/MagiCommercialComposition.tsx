import React from 'react';
import { CheckCircle2, MapPin, MessageCircle, ShieldAlert, Sparkles } from 'lucide-react';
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
import { FONTS, SAFE_ZONES, SPRING_PRESETS } from '../../constants';
import type { MagiOverlayItem } from '../../types';

export const MAGI_COMMERCIAL_FPS = 30;
export const MAGI_COMMERCIAL_FRAMES = 16 * MAGI_COMMERCIAL_FPS; // 480 frames (16.00s)

const OVERLAYS: MagiOverlayItem[] = [
  {
    id: 'ov_hook',
    startSec: 0.35,
    durationSec: 3.4,
    kind: 'hook_alert',
    headline: '1.500€ BLOCCATI?',
    subline: 'A Natale nessuna sorpresa.',
    accentColor: '#E6242E',
  },
  {
    id: 'ov_loc',
    startSec: 4.3,
    durationSec: 3.4,
    kind: 'location_tag',
    headline: 'MONOPOLI • PORTO VECCHIO',
    subline: 'Ritiro rapido, zero costi nascosti',
    accentColor: '#FFCE70',
  },
  {
    id: 'ov_benefits',
    startSec: 8.4,
    durationSec: 3.4,
    kind: 'benefit_pills',
    headline: 'PREZZO CHIARO • ANCHE 1 GIORNO',
    subline: 'Auto & Scooter • Assistenza diretta in sede',
    accentColor: '#34D399',
  },
  {
    id: 'ov_cta',
    startSec: 12.1,
    durationSec: 3.9,
    kind: 'cta_card',
    headline: 'PRENOTA ORA: GORENTGO.IT',
    subline: 'Via Europa Libera 15/F, Monopoli • WA 340 1849414',
    accentColor: '#E6242E',
  },
];

const FilmOverlay: React.FC<{ item: MagiOverlayItem }> = ({ item }) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const enter = spring({ frame, fps, config: SPRING_PRESETS.snappy });
  const exit = spring({
    frame: Math.max(0, frame - Math.max(0, durationInFrames - 10)),
    fps,
    config: SPRING_PRESETS.snappy,
  });
  const visibility = Math.max(0, Math.min(1, enter)) * (1 - exit);

  if (item.kind === 'hook_alert') {
    return (
      <AbsoluteFill
        style={{
          pointerEvents: 'none',
          justifyContent: 'flex-start',
          alignItems: 'center',
          paddingTop: SAFE_ZONES.vertical9x16.top + 30,
          opacity: visibility,
        }}
      >
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 8,
            transform: `translateY(${(1 - enter) * -24}px) scale(${0.92 + 0.08 * enter})`,
          }}
        >
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 10,
              padding: '10px 22px',
              borderRadius: 999,
              backgroundColor: 'rgba(12, 4, 7, 0.72)',
              border: '1.5px solid rgba(255, 68, 79, 0.85)',
              backdropFilter: 'blur(8px)',
            }}
          >
            <ShieldAlert size={24} color="#ff444f" />
            <span
              style={{
                fontFamily: FONTS.heading,
                fontSize: 30,
                fontWeight: 900,
                color: '#ffffff',
                letterSpacing: '0.03em',
              }}
            >
              {item.headline}
            </span>
          </div>
          {item.subline ? (
            <span
              style={{
                fontFamily: FONTS.heading,
                fontSize: 24,
                fontWeight: 700,
                color: '#ffe8b8',
                textShadow: '0 4px 16px rgba(0,0,0,0.9)',
              }}
            >
              {item.subline}
            </span>
          ) : null}
        </div>
      </AbsoluteFill>
    );
  }

  if (item.kind === 'location_tag') {
    return (
      <AbsoluteFill
        style={{
          pointerEvents: 'none',
          justifyContent: 'flex-start',
          alignItems: 'center',
          paddingTop: SAFE_ZONES.vertical9x16.top,
          opacity: visibility,
        }}
      >
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 8,
            transform: `translateY(${(1 - enter) * -18}px)`,
          }}
        >
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 8,
              padding: '8px 20px',
              borderRadius: 999,
              backgroundColor: 'rgba(8, 14, 28, 0.68)',
              border: '1px solid rgba(255, 206, 112, 0.75)',
            }}
          >
            <MapPin size={20} color="#ffce70" />
            <span
              style={{
                fontFamily: FONTS.heading,
                fontSize: 22,
                fontWeight: 800,
                color: '#ffffff',
                letterSpacing: '0.08em',
              }}
            >
              {item.headline}
            </span>
          </div>
          {item.subline ? (
            <span
              style={{
                fontFamily: FONTS.heading,
                fontSize: 24,
                fontWeight: 700,
                color: '#ffffff',
                textShadow: '0 4px 16px rgba(0,0,0,0.92)',
              }}
            >
              {item.subline}
            </span>
          ) : null}
        </div>
      </AbsoluteFill>
    );
  }

  if (item.kind === 'benefit_pills') {
    return (
      <AbsoluteFill
        style={{
          pointerEvents: 'none',
          justifyContent: 'flex-end',
          alignItems: 'center',
          paddingBottom: SAFE_ZONES.vertical9x16.bottom - 50,
          opacity: visibility,
        }}
      >
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 8,
            transform: `translateY(${(1 - enter) * 24}px)`,
          }}
        >
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 10,
              padding: '10px 24px',
              borderRadius: 999,
              backgroundColor: 'rgba(8, 16, 30, 0.74)',
              border: '1.5px solid rgba(52, 211, 153, 0.8)',
            }}
          >
            <CheckCircle2 size={24} color="#34d399" />
            <span
              style={{
                fontFamily: FONTS.heading,
                fontSize: 25,
                fontWeight: 800,
                color: '#ffffff',
                letterSpacing: '0.03em',
              }}
            >
              {item.headline}
            </span>
          </div>
          {item.subline ? (
            <span
              style={{
                fontFamily: FONTS.heading,
                fontSize: 21,
                fontWeight: 700,
                color: '#e2e8f0',
                textShadow: '0 3px 12px rgba(0,0,0,0.9)',
              }}
            >
              {item.subline}
            </span>
          ) : null}
        </div>
      </AbsoluteFill>
    );
  }

  // cta_card
  const pulse = 1 + Math.sin((frame / fps) * Math.PI * 3.2) * 0.02;
  return (
    <AbsoluteFill
      style={{
        pointerEvents: 'none',
        justifyContent: 'flex-end',
        alignItems: 'center',
        paddingBottom: SAFE_ZONES.vertical9x16.bottom - 90,
        opacity: visibility,
      }}
    >
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 12,
          transform: `translateY(${(1 - enter) * 32}px)`,
        }}
      >
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 10,
            padding: '14px 28px',
            borderRadius: 999,
            background: 'linear-gradient(135deg, #e6242e 0%, #a90f18 100%)',
            border: '2px solid #ffce70',
            boxShadow: '0 14px 36px rgba(230, 36, 46, 0.5)',
            transform: `scale(${pulse})`,
          }}
        >
          <Sparkles size={24} color="#ffce70" />
          <span
            style={{
              fontFamily: FONTS.heading,
              fontSize: 28,
              fontWeight: 900,
              color: '#ffffff',
              letterSpacing: '0.04em',
            }}
          >
            {item.headline}
          </span>
        </div>

        {item.subline ? (
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 8,
              padding: '8px 18px',
              borderRadius: 999,
              backgroundColor: 'rgba(8, 14, 28, 0.78)',
              border: '1px solid rgba(255,255,255,0.35)',
            }}
          >
            <MessageCircle size={18} color="#34d399" />
            <span
              style={{
                fontFamily: FONTS.heading,
                fontSize: 19,
                fontWeight: 700,
                color: '#f8fafc',
              }}
            >
              {item.subline}
            </span>
          </div>
        ) : null}
      </div>
    </AbsoluteFill>
  );
};

export const MagiCommercialComposition: React.FC = () => {
  const { fps } = useVideoConfig();
  const segFrames = 8 * fps; // 240 frames per 8s segment

  return (
    <AbsoluteFill style={{ backgroundColor: '#000000' }}>
      {/* Colonna sonora pulita (strip AI music abilitato sulle clip generate) */}
      <Audio
        src={staticFile('gorent_monopoli/gorent_music.mp3')}
        loop
        volume={(f) => {
          const fadeIn = spring({ frame: f, fps, config: { damping: 28, stiffness: 50, mass: 1.1 } });
          const fadeOut =
            f >= MAGI_COMMERCIAL_FRAMES - 30
              ? spring({
                  frame: f - (MAGI_COMMERCIAL_FRAMES - 30),
                  fps,
                  config: { damping: 28, stiffness: 50, mass: 1.1 },
                })
              : 0;
          return 0.65 * Math.min(1, fadeIn) * (1 - Math.min(1, fadeOut));
        }}
      />

      {/* Segmento 1 (0s - 8s): MAGI-2 guidato da Blender blockout seg_01 */}
      <Sequence name="MAGI-2 Segmento 1 (Hook + Drone Monopoli)" from={0} durationInFrames={segFrames}>
        <OffthreadVideo
          src={staticFile('projects/gorent_monopoli_v2/generations/final/seg_01_final.mp4')}
          muted
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
        <Audio src={staticFile('projects/gorent_monopoli_v2/audio_stems/seg_01/sfx.wav')} volume={0.45} />
      </Sequence>

      {/* Segmento 2 (8s - 16s): MAGI-2 guidato da Blender blockout seg_02 */}
      <Sequence name="MAGI-2 Segmento 2 (Lungomare + Finale Porto Vecchio)" from={segFrames} durationInFrames={segFrames}>
        <OffthreadVideo
          src={staticFile('projects/gorent_monopoli_v2/generations/final/seg_02_final.mp4')}
          muted
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
        <Audio src={staticFile('projects/gorent_monopoli_v2/audio_stems/seg_02/sfx.wav')} volume={0.45} />
      </Sequence>

      {/* Overlay cinematografici sincronizzati sui timestamp */}
      {OVERLAYS.map((ov) => (
        <Sequence
          key={ov.id}
          name={`Overlay ${ov.id}`}
          from={Math.round(ov.startSec * fps)}
          durationInFrames={Math.round(ov.durationSec * fps)}
        >
          <FilmOverlay item={ov} />
        </Sequence>
      ))}

      {/* Leggera vignetta cinema + grana pellicola */}
      <AbsoluteFill
        style={{
          pointerEvents: 'none',
          background:
            'radial-gradient(circle at 50% 50%, transparent 58%, rgba(0, 0, 0, 0.48) 100%)',
        }}
      />
    </AbsoluteFill>
  );
};
