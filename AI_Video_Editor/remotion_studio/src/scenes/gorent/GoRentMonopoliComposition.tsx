import React from 'react';
import { CheckCircle2, MapPin, MessageCircle, ShieldAlert, Sparkles } from 'lucide-react';
import {
  AbsoluteFill,
  Audio,
  Img,
  OffthreadVideo,
  Sequence,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { FONTS, SAFE_ZONES, SPRING_PRESETS } from '../../constants';

export const GORENT_MONOPOLI_FRAMES = 600; // 20.00s @ 30fps

/**
 * Atto 1 (0.00s - 4.00s | frame 0..120):
 * Problema #1 degli autonoleggi: blocco cauzionale / costi nascosti.
 */
const Act1Problem: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const stamp = spring({ frame: Math.max(0, frame - 18), fps, config: SPRING_PRESETS.bouncy });
  const sub = spring({ frame: Math.max(0, frame - 36), fps, config: SPRING_PRESETS.smooth });

  return (
    <AbsoluteFill style={{ backgroundColor: '#06080d', overflow: 'hidden' }}>
      <OffthreadVideo
        src={staticFile('gorent_monopoli/02_airport_queue.mp4')}
        muted
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          filter: 'saturate(0.35) contrast(1.18) brightness(0.58)',
          transform: `scale(${1.04 + Math.sin((frame / fps) * 0.8) * 0.02})`,
        }}
      />

      {/* Vignetta drammatica da thriller */}
      <AbsoluteFill
        style={{
          background:
            'radial-gradient(circle at 50% 45%, rgba(0,0,0,0.18) 0%, rgba(4,6,12,0.82) 100%)',
        }}
      />

      <AbsoluteFill
        style={{
          justifyContent: 'center',
          alignItems: 'center',
          paddingLeft: 64,
          paddingRight: 64,
        }}
      >
        {/* Timbro drammatico 1.500€ BLOCCATI */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 18,
            opacity: Math.min(1, stamp),
            transform: `scale(${1.55 - 0.55 * stamp}) rotate(-4deg)`,
          }}
        >
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 14,
              padding: '18px 34px',
              borderRadius: 18,
              border: '5px solid #ff2e3a',
              backgroundColor: 'rgba(18, 4, 7, 0.88)',
              boxShadow: '0 0 45px rgba(255, 46, 58, 0.55)',
            }}
          >
            <ShieldAlert size={44} color="#ff2e3a" strokeWidth={2.6} />
            <span
              style={{
                fontFamily: FONTS.heading,
                fontSize: 50,
                fontWeight: 900,
                color: '#ffffff',
                letterSpacing: '0.02em',
              }}
            >
              1.500€ BLOCCATI?
            </span>
          </div>

          <span
            style={{
              fontFamily: FONTS.heading,
              fontSize: 34,
              fontWeight: 800,
              color: '#ff9ca2',
              letterSpacing: '0.06em',
              textShadow: '0 4px 16px rgba(0,0,0,0.9)',
            }}
          >
            + COSTI EXTRA AL RIENTRO
          </span>
        </div>

        {/* Sottotitolo natalizio */}
        <div
          style={{
            marginTop: 54,
            opacity: Math.min(1, sub),
            transform: `translateY(${(1 - sub) * 28}px)`,
            textAlign: 'center',
          }}
        >
          <span
            style={{
              fontFamily: FONTS.heading,
              fontSize: 38,
              fontWeight: 700,
              color: '#fff4d6',
              lineHeight: 1.25,
              textShadow: '0 6px 24px rgba(0,0,0,0.9)',
            }}
          >
            A Natale l’unica sorpresa
            <br />
            deve stare sotto l’albero.
          </span>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/**
 * Atto 2 (4.00s - 11.50s | frame 120..345):
 * Monopoli reale (Porto Antico -> Guida Lungomare -> Cala Porta Vecchia).
 */
const Act2MonopoliShowcase: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cut1 = spring({ frame: Math.max(0, frame - 70), fps, config: SPRING_PRESETS.smooth });
  const cut2 = spring({ frame: Math.max(0, frame - 150), fps, config: SPRING_PRESETS.smooth });
  const badgeIn = spring({ frame: Math.max(0, frame - 8), fps, config: SPRING_PRESETS.snappy });

  const locationLabel =
    frame < 75
      ? 'PORTO ANTICO • MONOPOLI'
      : frame < 155
        ? 'VERSO IL LUNGOMARE'
        : 'CALA PORTA VECCHIA • MONOPOLI';

  return (
    <AbsoluteFill style={{ backgroundColor: '#05080f', overflow: 'hidden' }}>
      {/* Clip 2A: Foto reale Porto Antico di Monopoli con movimento drone simulato */}
      <AbsoluteFill style={{ opacity: 1 - cut1 }}>
        <Img
          src={staticFile('gorent_monopoli/porto_antico.jpg')}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            transform: `scale(${1.14 + (frame / 90) * 0.08}) translateX(${(frame / 90) * -2.5}%)`,
            filter: 'contrast(1.08) saturate(1.12) brightness(0.92)',
          }}
        />
      </AbsoluteFill>

      {/* Clip 2B: Guida dinamica POV */}
      <AbsoluteFill style={{ opacity: cut1 * (1 - cut2) }}>
        <OffthreadVideo
          src={staticFile('gorent_monopoli/04_driving_pov.mp4')}
          muted
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            filter: 'contrast(1.1) saturate(1.15)',
          }}
        />
      </AbsoluteFill>

      {/* Clip 2C: Foto reale Cala Porta Vecchia con movimento drone */}
      <AbsoluteFill style={{ opacity: cut2 }}>
        <Img
          src={staticFile('gorent_monopoli/porta_vecchia.jpg')}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            transform: `scale(${1.18 - ((frame - 150) / 90) * 0.08}) translateX(${((frame - 150) / 90) * 2.2}%)`,
            filter: 'contrast(1.08) saturate(1.14) brightness(0.9)',
          }}
        />
      </AbsoluteFill>

      {/* Bagliore caldo natalizio sui bordi */}
      <AbsoluteFill
        style={{
          background:
            'linear-gradient(180deg, rgba(8,14,28,0.55) 0%, transparent 28%, transparent 65%, rgba(8,12,24,0.82) 100%)',
        }}
      />

      {/* Badge posizione reale Monopoli */}
      <div
        style={{
          position: 'absolute',
          top: SAFE_ZONES.vertical9x16.top - 40,
          left: 0,
          right: 0,
          display: 'flex',
          justifyContent: 'center',
          opacity: Math.min(1, badgeIn),
          transform: `translateY(${(1 - badgeIn) * -24}px)`,
        }}
      >
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 10,
            padding: '12px 24px',
            borderRadius: 999,
            backgroundColor: 'rgba(10, 18, 36, 0.84)',
            border: '2px solid rgba(255, 206, 112, 0.85)',
            boxShadow: '0 10px 30px rgba(0,0,0,0.45)',
          }}
        >
          <MapPin size={24} color="#ffce70" />
          <span
            style={{
              fontFamily: FONTS.heading,
              fontSize: 24,
              fontWeight: 800,
              color: '#ffffff',
              letterSpacing: '0.08em',
            }}
          >
            {locationLabel}
          </span>
        </div>
      </div>

      {/* Headline in basso */}
      <div
        style={{
          position: 'absolute',
          bottom: SAFE_ZONES.vertical9x16.bottom - 30,
          left: 56,
          right: 56,
          textAlign: 'center',
        }}
      >
        <span
          style={{
            fontFamily: FONTS.heading,
            fontSize: 44,
            fontWeight: 900,
            color: '#ffffff',
            lineHeight: 1.18,
            textShadow: '0 6px 24px rgba(0,0,0,0.92)',
          }}
        >
          Vivi Monopoli e la Puglia
          <br />
          <span style={{ color: '#ffce70' }}>senza pensieri.</span>
        </span>
      </div>
    </AbsoluteFill>
  );
};

/**
 * Atto 3 (11.50s - 15.50s | frame 345..465):
 * Consegna chiavi + vantaggi reali GO!RENT.
 */
const Act3Solution: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const p1 = spring({ frame: Math.max(0, frame - 8), fps, config: SPRING_PRESETS.snappy });
  const p2 = spring({ frame: Math.max(0, frame - 22), fps, config: SPRING_PRESETS.snappy });
  const p3 = spring({ frame: Math.max(0, frame - 36), fps, config: SPRING_PRESETS.snappy });

  const items = [
    { text: 'ZERO COSTI NASCOSTI', prog: p1 },
    { text: 'AUTO & SCOOTER ANCHE 1 GIORNO', prog: p2 },
    { text: 'RITIRO RAPIDO A MONOPOLI', prog: p3 },
  ];

  return (
    <AbsoluteFill style={{ backgroundColor: '#05080f', overflow: 'hidden' }}>
      <OffthreadVideo
        src={staticFile('gorent_monopoli/03_car_keys.mp4')}
        muted
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          filter: 'contrast(1.08) brightness(0.75)',
        }}
      />

      <AbsoluteFill
        style={{
          background:
            'linear-gradient(180deg, rgba(6,10,20,0.45) 0%, rgba(6,10,20,0.78) 100%)',
          justifyContent: 'center',
          alignItems: 'center',
          gap: 22,
          paddingLeft: 60,
          paddingRight: 60,
        }}
      >
        {items.map((item) => (
          <div
            key={item.text}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 16,
              padding: '18px 28px',
              borderRadius: 20,
              backgroundColor: 'rgba(10, 22, 46, 0.9)',
              border: '2px solid rgba(255, 206, 112, 0.75)',
              boxShadow: '0 14px 32px rgba(0,0,0,0.55)',
              opacity: Math.min(1, item.prog),
              transform: `translateY(${(1 - item.prog) * 32}px) scale(${0.9 + 0.1 * item.prog})`,
            }}
          >
            <CheckCircle2 size={32} color="#34d399" strokeWidth={2.6} />
            <span
              style={{
                fontFamily: FONTS.heading,
                fontSize: 30,
                fontWeight: 800,
                color: '#ffffff',
                letterSpacing: '0.03em',
              }}
            >
              {item.text}
            </span>
          </div>
        ))}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/**
 * Atto 4 (15.50s - 20.00s | frame 465..600):
 * Scena 3D Blender (Porto Vecchio + logo 3D GO!RENT) + CTA Natale gorentgo.it.
 */
const Act4BlenderFinale: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const ctaIn = spring({ frame: Math.max(0, frame - 72), fps, config: SPRING_PRESETS.bouncy });
  const pulse = 1 + Math.sin((frame / fps) * Math.PI * 3.5) * 0.025;

  return (
    <AbsoluteFill style={{ backgroundColor: '#05080f', overflow: 'hidden' }}>
      {/* Clip 3D renderizzata in Blender 5.3 (90 frame) con fermo finale */}
      <OffthreadVideo
        src={staticFile('gorent_monopoli/gorent_monopoli_3d.mp4')}
        muted
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
        }}
      />

      {/* CTA finale nella Safe Zone inferiore */}
      <div
        style={{
          position: 'absolute',
          bottom: SAFE_ZONES.vertical9x16.bottom - 140,
          left: 56,
          right: 56,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 14,
          opacity: Math.min(1, ctaIn),
          transform: `translateY(${(1 - ctaIn) * 40}px)`,
        }}
      >
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 12,
            padding: '18px 34px',
            borderRadius: 999,
            background: 'linear-gradient(135deg, #e6242e 0%, #b3121b 100%)',
            border: '3px solid #ffce70',
            boxShadow: '0 16px 38px rgba(230, 36, 46, 0.55)',
            transform: `scale(${pulse})`,
          }}
        >
          <Sparkles size={28} color="#ffce70" />
          <span
            style={{
              fontFamily: FONTS.heading,
              fontSize: 32,
              fontWeight: 900,
              color: '#ffffff',
              letterSpacing: '0.04em',
            }}
          >
            PRENOTA ORA: GORENTGO.IT
          </span>
        </div>

        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 10,
            padding: '10px 22px',
            borderRadius: 999,
            backgroundColor: 'rgba(8, 16, 34, 0.88)',
            border: '1.5px solid rgba(255,255,255,0.35)',
          }}
        >
          <MessageCircle size={22} color="#34d399" />
          <span
            style={{
              fontFamily: FONTS.heading,
              fontSize: 22,
              fontWeight: 700,
              color: '#f1f5f9',
            }}
          >
            Via Europa Libera 15/F, Monopoli • WhatsApp 340 1849414
          </span>
        </div>
      </div>
    </AbsoluteFill>
  );
};

export const GoRentMonopoliComposition: React.FC = () => {
  const { fps } = useVideoConfig();

  return (
    <AbsoluteFill style={{ backgroundColor: '#000000' }}>
      <Audio
        src={staticFile('gorent_monopoli/gorent_music.mp3')}
        loop
        volume={(f) => {
          const fadeIn = spring({ frame: f, fps, config: { damping: 30, stiffness: 45, mass: 1.2 } });
          const fadeOut =
            f >= GORENT_MONOPOLI_FRAMES - 36
              ? spring({
                  frame: f - (GORENT_MONOPOLI_FRAMES - 36),
                  fps,
                  config: { damping: 28, stiffness: 45, mass: 1.2 },
                })
              : 0;
          return 0.72 * Math.min(1, fadeIn) * (1 - Math.min(1, fadeOut));
        }}
      />

      <Sequence name="1. Problema Cauzione & Costi" from={0} durationInFrames={120}>
        <Act1Problem />
      </Sequence>

      <Sequence name="2. Monopoli Reale (Porto Antico & Cala Porta Vecchia)" from={120} durationInFrames={225}>
        <Act2MonopoliShowcase />
      </Sequence>

      <Sequence name="3. Soluzione GO!RENT" from={345} durationInFrames={120}>
        <Act3Solution />
      </Sequence>

      <Sequence name="4. Finale 3D Blender + CTA gorentgo.it" from={465} durationInFrames={135}>
        <Act4BlenderFinale />
      </Sequence>
    </AbsoluteFill>
  );
};
