import React from 'react';
import {
  AlertTriangle,
  ArrowRight,
  Calendar,
  CalendarCheck2,
  Car,
  CheckCircle2,
  Clock,
  Cpu,
  HeartHandshake,
  Lock,
  MapPin,
  Quote,
  Sparkles,
  User,
  XCircle,
} from 'lucide-react';
import {
  AbsoluteFill,
  Audio,
  Sequence,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { FONTS, SPRING_PRESETS } from '../constants';

export const SOFTWARENT_TESTIMONIANZA1_FRAMES = 1050; // 35s @ 30fps (1080x1920)

const BG_DARK = '#0B0A07';
const ORANGE = '#FF5A1F';
const IVORY = '#F5F4EF';
const MUTED = 'rgba(245, 244, 239, 0.72)';
const GREEN = '#22C55E';
const RED = '#EF4444';
const CARD_BG = 'rgba(20, 18, 13, 0.92)';

const SCENE_RANGES = [
  { start: 0, duration: 150, label: '01 • L’INCIDENTE' },
  { start: 150, duration: 210, label: '02 • LO STRESS' },
  { start: 360, duration: 210, label: '03 • IL DUBBIO' },
  { start: 570, duration: 270, label: '04 • LA SVOLTA' },
  { start: 840, duration: 210, label: '05 • IL RISULTATO' },
] as const;

/* ============================================================================
 * SHARED BACKDROP & CHROME
 * ========================================================================== */

const SquareGridBackdrop: React.FC = () => {
  const frame = useCurrentFrame();
  const driftX = (frame * 0.42) % 64;
  const driftY = (frame * 0.24) % 64;

  // Dynamic mood glow: alert red in scenes 1-2, warm orange in 3, emerald/orange in 4-5
  const redGlowOpacity = interpolate(frame, [0, 60, 320, 400], [0.16, 0.24, 0.22, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const greenGlowOpacity = interpolate(frame, [540, 620, 900, 1050], [0, 0.16, 0.22, 0.18], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill style={{ backgroundColor: BG_DARK, overflow: 'hidden' }}>
      {/* Primary 64px SoftwaRent orange square grid */}
      <div
        style={{
          position: 'absolute',
          inset: -64,
          backgroundImage: `
            linear-gradient(to right, rgba(255, 90, 31, 0.14) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(255, 90, 31, 0.14) 1px, transparent 1px)
          `,
          backgroundSize: '64px 64px',
          transform: `translate(${driftX}px, ${driftY}px)`,
        }}
      />
      {/* Fine 16px sub-grid */}
      <div
        style={{
          position: 'absolute',
          inset: -64,
          backgroundImage: `
            linear-gradient(to right, rgba(245, 244, 239, 0.035) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(245, 244, 239, 0.035) 1px, transparent 1px)
          `,
          backgroundSize: '16px 16px',
          transform: `translate(${driftX}px, ${driftY}px)`,
        }}
      />
      {/* Base warm vignette */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'radial-gradient(circle at 50% 44%, rgba(255, 90, 31, 0.17) 0%, rgba(11, 10, 7, 0.72) 56%, rgba(11, 10, 7, 0.97) 100%)',
        }}
      />
      {/* Alert red mood overlay for Hook & Problem */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          opacity: redGlowOpacity,
          background:
            'radial-gradient(circle at 50% 40%, rgba(239, 68, 68, 0.65) 0%, transparent 62%)',
        }}
      />
      {/* Emerald clarity mood overlay for Solution & Result */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          opacity: greenGlowOpacity,
          background:
            'radial-gradient(circle at 50% 42%, rgba(34, 197, 94, 0.55) 0%, transparent 64%)',
        }}
      />
    </AbsoluteFill>
  );
};

const StoryHeaderChrome: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <div
      style={{
        position: 'absolute',
        top: 66,
        left: 60,
        right: 60,
        zIndex: 20,
        display: 'flex',
        flexDirection: 'column',
        gap: 18,
      }}
    >
      {/* 5-segment progress bar */}
      <div style={{ display: 'flex', gap: 10, width: '100%' }}>
        {SCENE_RANGES.map((seg, i) => {
          const fill = interpolate(
            frame,
            [seg.start, seg.start + seg.duration],
            [0, 1],
            { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
          );
          const isAlert = i <= 1;
          const barColor = i >= 3 ? GREEN : isAlert ? ORANGE : ORANGE;
          return (
            <div
              key={seg.label}
              style={{
                flex: 1,
                height: 6,
                borderRadius: 99,
                backgroundColor: 'rgba(245, 244, 239, 0.14)',
                overflow: 'hidden',
              }}
            >
              <div
                style={{
                  width: `${fill * 100}%`,
                  height: '100%',
                  borderRadius: 99,
                  backgroundColor: barColor,
                  boxShadow: `0 0 12px ${barColor}`,
                }}
              />
            </div>
          );
        })}
      </div>

      {/* Top brand bar */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <div
            style={{
              width: 34,
              height: 34,
              borderRadius: 10,
              background: `linear-gradient(135deg, ${ORANGE} 0%, #FF8243 100%)`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 6px 18px rgba(255, 90, 31, 0.35)',
            }}
          >
            <Car size={20} color={BG_DARK} strokeWidth={2.6} />
          </div>
          <span
            style={{
              fontFamily: FONTS.heading,
              fontSize: 24,
              fontWeight: 800,
              color: IVORY,
              letterSpacing: '-0.02em',
            }}
          >
            Softwa<span style={{ color: ORANGE }}>Rent</span>
          </span>
        </div>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 8,
            padding: '8px 16px',
            borderRadius: 999,
            backgroundColor: 'rgba(245, 244, 239, 0.08)',
            border: '1px solid rgba(245, 244, 239, 0.16)',
          }}
        >
          <span
            style={{
              width: 8,
              height: 8,
              borderRadius: '50%',
              backgroundColor: GREEN,
              boxShadow: `0 0 10px ${GREEN}`,
            }}
          />
          <span
            style={{
              fontFamily: FONTS.mono,
              fontSize: 15,
              fontWeight: 700,
              color: IVORY,
              letterSpacing: '0.06em',
            }}
          >
            INTERVISTA REALE #1
          </span>
        </div>
      </div>
    </div>
  );
};

const SceneWrapper: React.FC<{
  durationInFrames: number;
  children: React.ReactNode;
}> = ({ durationInFrames, children }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enter = spring({ frame, fps, config: SPRING_PRESETS.snappy });
  const exit = spring({
    frame: Math.max(0, frame - Math.max(0, durationInFrames - 12)),
    fps,
    config: SPRING_PRESETS.snappy,
  });

  const opacity = enter * (1 - exit);
  const translateY = interpolate(enter, [0, 1], [36, 0]) - exit * 24;
  const scale = interpolate(enter, [0, 1], [0.96, 1]) * (1 - exit * 0.03);

  return (
    <AbsoluteFill
      style={{
        justifyContent: 'center',
        alignItems: 'center',
        padding: '180px 64px 200px 64px',
        opacity,
        transform: `translateY(${translateY}px) scale(${scale})`,
      }}
    >
      <div
        style={{
          width: '100%',
          maxWidth: 940,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 32,
        }}
      >
        {children}
      </div>
    </AbsoluteFill>
  );
};

const PillTag: React.FC<{
  text: string;
  color?: string;
  icon?: React.ReactNode;
}> = ({ text, color = ORANGE, icon }) => (
  <div
    style={{
      display: 'inline-flex',
      alignItems: 'center',
      gap: 10,
      padding: '10px 22px',
      borderRadius: 999,
      backgroundColor: `${color}1F`,
      border: `1.5px solid ${color}77`,
      boxShadow: `0 0 24px ${color}24`,
    }}
  >
    {icon}
    <span
      style={{
        fontFamily: FONTS.mono,
        fontSize: 19,
        fontWeight: 700,
        color,
        letterSpacing: '0.08em',
        textTransform: 'uppercase',
      }}
    >
      {text}
    </span>
  </div>
);

/* ============================================================================
 * SCENE 1: HOOK (0s - 5s | frames 0 - 150)
 * Double-booking collision: 1 car assigned to 2 clients -> DOPPIA PRENOTAZIONE ❌
 * ========================================================================== */

const Scene1Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const carEnter = spring({ frame: Math.max(0, frame - 8), fps, config: SPRING_PRESETS.snappy });
  const clientsApproach = spring({
    frame: Math.max(0, frame - 22),
    fps,
    config: { damping: 14, stiffness: 120, mass: 0.9 },
  });
  const collisionFrame = 58;
  const hitSpring = spring({
    frame: Math.max(0, frame - collisionFrame),
    fps,
    config: SPRING_PRESETS.bouncy,
  });
  const punchlineEnter = spring({
    frame: Math.max(0, frame - 80),
    fps,
    config: SPRING_PRESETS.snappy,
  });

  // Screen micro-shake right on collision
  const shakeDecay =
    frame >= collisionFrame ? Math.exp(-(frame - collisionFrame) * 0.22) : 0;
  const shakeX = Math.sin(frame * 2.4) * 14 * shakeDecay;
  const shakeY = Math.cos(frame * 3.1) * 9 * shakeDecay;

  const isCollided = frame >= collisionFrame;
  const clientOffsetX = interpolate(clientsApproach, [0, 1], [150, 0]);
  const pulse = 0.5 + 0.5 * Math.sin(frame * 0.25);

  return (
    <SceneWrapper durationInFrames={150}>
      <PillTag
        text="ESTATE • GESTIONE MANUALE"
        color={RED}
        icon={<AlertTriangle size={20} color={RED} strokeWidth={2.5} />}
      />

      {/* Opening quote */}
      <h1
        style={{
          margin: 0,
          textAlign: 'center',
          fontFamily: FONTS.heading,
          fontSize: 48,
          fontWeight: 800,
          lineHeight: 1.18,
          color: IVORY,
          letterSpacing: '-0.025em',
        }}
      >
        “In piena estate guidavo e dovevo{' '}
        <span style={{ color: ORANGE }}>confermare le auto a mano</span>...”
      </h1>

      {/* Animated Double-Booking Collision Card */}
      <div
        style={{
          width: '100%',
          borderRadius: 36,
          backgroundColor: CARD_BG,
          border: `2px solid ${isCollided ? RED : 'rgba(255, 90, 31, 0.35)'}`,
          boxShadow: isCollided
            ? `0 28px 90px rgba(0,0,0,0.8), 0 0 ${45 + pulse * 35}px rgba(239, 68, 68, 0.38)`
            : '0 28px 90px rgba(0,0,0,0.75)',
          padding: '38px 34px',
          position: 'relative',
          overflow: 'hidden',
          transform: `translate(${shakeX}px, ${shakeY}px)`,
        }}
      >
        {/* Custom Animated Collision Diagram SVG */}
        <svg viewBox="0 0 820 430" style={{ width: '100%', height: 'auto', display: 'block' }}>
          <defs>
            <linearGradient id="carGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#26221A" />
              <stop offset="100%" stopColor="#16140F" />
            </linearGradient>
            <filter id="redGlow" x="-30%" y="-30%" width="160%" height="160%">
              <feGaussianBlur stdDeviation="8" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Animated dashed converging paths */}
          <path
            d="M 190 295 C 240 220, 310 190, 385 165"
            fill="none"
            stroke={isCollided ? RED : ORANGE}
            strokeWidth={5}
            strokeDasharray="12 10"
            strokeDashoffset={-frame * 2.2}
            opacity={0.9}
          />
          <path
            d="M 630 295 C 580 220, 510 190, 435 165"
            fill="none"
            stroke={isCollided ? RED : ORANGE}
            strokeWidth={5}
            strokeDasharray="12 10"
            strokeDashoffset={-frame * 2.2}
            opacity={0.9}
          />

          {/* Top Single Car Node */}
          <g
            transform={`translate(410, 96) scale(${interpolate(carEnter, [0, 1], [0.7, 1])})`}
          >
            <rect
              x={-175}
              y={-72}
              width={350}
              height={144}
              rx={26}
              fill="url(#carGrad)"
              stroke={isCollided ? RED : ORANGE}
              strokeWidth={isCollided ? 4 : 2.5}
            />
            {/* Stylized car silhouette */}
            <g transform="translate(-145, -36)">
              <rect x={0} y={8} width={76} height={56} rx={16} fill={isCollided ? `${RED}28` : `${ORANGE}24`} />
              <path
                d="M 15 44 L 22 28 C 24 24, 28 22, 33 22 L 48 22 C 53 22, 57 24, 59 28 L 64 44 Z"
                fill="none"
                stroke={isCollided ? RED : ORANGE}
                strokeWidth={3}
                strokeLinejoin="round"
              />
              <rect x={12} y={40} width={54} height={14} rx={5} fill={isCollided ? RED : ORANGE} />
              <circle cx={23} cy={55} r={5.5} fill={IVORY} />
              <circle cx={55} cy={55} r={5.5} fill={IVORY} />
            </g>
            <text
              x={-52}
              y={-12}
              fill={IVORY}
              fontFamily={FONTS.heading}
              fontSize={28}
              fontWeight={800}
            >
              FIAT 500
            </text>
            <text
              x={-52}
              y={20}
              fill={MUTED}
              fontFamily={FONTS.mono}
              fontSize={18}
              fontWeight={700}
            >
              TARGA GH 482 KL
            </text>
            <rect
              x={-52}
              y={32}
              width={185}
              height={24}
              rx={8}
              fill={isCollided ? `${RED}33` : 'rgba(245,244,239,0.1)'}
            />
            <text
              x={-40}
              y={49}
              fill={isCollided ? '#FCA5A5' : IVORY}
              fontFamily={FONTS.mono}
              fontSize={14}
              fontWeight={700}
            >
              1 SOLO VEICOLO DISP.
            </text>
          </g>

          {/* Collision Sparks on Impact */}
          {isCollided && (
            <g
              transform={`translate(410, 178) scale(${interpolate(hitSpring, [0, 1], [0.2, 1.15])})`}
              filter="url(#redGlow)"
            >
              {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
                <line
                  key={deg}
                  x1={0}
                  y1={-16}
                  x2={0}
                  y2={-38}
                  stroke={deg % 90 === 0 ? RED : '#FACC15'}
                  strokeWidth={5}
                  strokeLinecap="round"
                  transform={`rotate(${deg})`}
                />
              ))}
              <circle cx={0} cy={0} r={18} fill={RED} />
              <text
                x={0}
                y={7}
                textAnchor="middle"
                fill={IVORY}
                fontFamily={FONTS.heading}
                fontSize={22}
                fontWeight={900}
              >
                !
              </text>
            </g>
          )}

          {/* Client A Card (sliding in from left) */}
          <g transform={`translate(${168 - clientOffsetX}, 335)`}>
            <rect
              x={-148}
              y={-68}
              width={296}
              height={136}
              rx={24}
              fill="#191712"
              stroke={isCollided ? RED : 'rgba(245,244,239,0.28)'}
              strokeWidth={2.5}
            />
            <circle cx={-102} cy={-16} r={24} fill={`${ORANGE}28`} stroke={ORANGE} strokeWidth={2} />
            <text
              x={-102}
              y={-8}
              textAnchor="middle"
              fill={ORANGE}
              fontFamily={FONTS.heading}
              fontSize={22}
              fontWeight={800}
            >
              A
            </text>
            <text x={-64} y={-20} fill={IVORY} fontFamily={FONTS.heading} fontSize={23} fontWeight={800}>
              Cliente Marco R.
            </text>
            <text x={-64} y={8} fill={MUTED} fontFamily={FONTS.mono} fontSize={16} fontWeight={600}>
              14 AGO • 10:00
            </text>
            <rect x={-124} y={26} width={248} height={28} rx={10} fill={`${GREEN}22`} />
            <text
              x={0}
              y={45}
              textAnchor="middle"
              fill={GREEN}
              fontFamily={FONTS.mono}
              fontSize={15}
              fontWeight={700}
            >
              ✓ CONFERMATA VIA WHATSAPP
            </text>
          </g>

          {/* Client B Card (sliding in from right) */}
          <g transform={`translate(${652 + clientOffsetX}, 335)`}>
            <rect
              x={-148}
              y={-68}
              width={296}
              height={136}
              rx={24}
              fill="#191712"
              stroke={isCollided ? RED : 'rgba(245,244,239,0.28)'}
              strokeWidth={2.5}
            />
            <circle cx={-102} cy={-16} r={24} fill={`${ORANGE}28`} stroke={ORANGE} strokeWidth={2} />
            <text
              x={-102}
              y={-8}
              textAnchor="middle"
              fill={ORANGE}
              fontFamily={FONTS.heading}
              fontSize={22}
              fontWeight={800}
            >
              B
            </text>
            <text x={-64} y={-20} fill={IVORY} fontFamily={FONTS.heading} fontSize={23} fontWeight={800}>
              Cliente Giulia V.
            </text>
            <text x={-64} y={8} fill={MUTED} fontFamily={FONTS.mono} fontSize={16} fontWeight={600}>
              14 AGO • 10:00
            </text>
            <rect x={-124} y={26} width={248} height={28} rx={10} fill={`${GREEN}22`} />
            <text
              x={0}
              y={45}
              textAnchor="middle"
              fill={GREEN}
              fontFamily={FONTS.mono}
              fontSize={15}
              fontWeight={700}
            >
              ✓ CONFERMATA AL TELEFONO
            </text>
          </g>
        </svg>

        {/* Big Red Slamming Alert Banner */}
        {isCollided && (
          <div
            style={{
              marginTop: 18,
              width: '100%',
              padding: '20px 28px',
              borderRadius: 22,
              backgroundColor: RED,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 16,
              transform: `scale(${interpolate(hitSpring, [0, 1], [1.28, 1])})`,
              boxShadow: '0 14px 40px rgba(239, 68, 68, 0.5)',
            }}
          >
            <XCircle size={36} color={IVORY} strokeWidth={2.8} />
            <span
              style={{
                fontFamily: FONTS.heading,
                fontSize: 33,
                fontWeight: 900,
                color: IVORY,
                letterSpacing: '0.02em',
              }}
            >
              DOPPIA PRENOTAZIONE ❌
            </span>
          </div>
        )}
      </div>

      {/* Punchline quote */}
      <div
        style={{
          opacity: punchlineEnter,
          transform: `translateY(${interpolate(punchlineEnter, [0, 1], [24, 0])}px)`,
          textAlign: 'center',
          padding: '18px 30px',
          borderRadius: 24,
          backgroundColor: 'rgba(239, 68, 68, 0.14)',
          border: '1.5px solid rgba(239, 68, 68, 0.45)',
        }}
      >
        <span
          style={{
            fontFamily: FONTS.heading,
            fontSize: 34,
            fontWeight: 800,
            color: IVORY,
            lineHeight: 1.25,
          }}
        >
          “...finché non abbiamo dato{' '}
          <span style={{ color: '#FCA5A5', textDecoration: 'underline', textDecorationColor: RED }}>
            la stessa auto a due persone
          </span>
          .”
        </span>
      </div>
    </SceneWrapper>
  );
};

/* ============================================================================
 * SCENE 2: PROBLEM (5s - 12s | frames 150 - 360)
 * Google Calendar gratis, zero costi... ma stress continuo
 * ========================================================================== */

const Scene2Problem: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const card1 = spring({ frame: Math.max(0, frame - 10), fps, config: SPRING_PRESETS.snappy });
  const card2 = spring({ frame: Math.max(0, frame - 34), fps, config: SPRING_PRESETS.snappy });
  const quoteIn = spring({ frame: Math.max(0, frame - 70), fps, config: SPRING_PRESETS.smooth });

  // Stress needle sweeps from -70deg (calm) to +78deg (redline) with nervous jitter
  const needleBase = interpolate(frame, [28, 105], [-70, 76], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const jitter = frame > 95 ? Math.sin(frame * 1.45) * 4.5 : 0;
  const needleDeg = needleBase + jitter;
  const stressPct = Math.round(
    interpolate(frame, [28, 105], [18, 98], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    })
  );

  // Subtle steering wheel oscillation
  const wheelAngle = Math.sin(frame * 0.12) * 14;

  return (
    <SceneWrapper durationInFrames={210}>
      <PillTag
        text="IL COSTO NASCOSTO DEL “GRATIS”"
        color={ORANGE}
        icon={<Calendar size={20} color={ORANGE} strokeWidth={2.5} />}
      />

      {/* Top headline contrast */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 18,
          flexWrap: 'wrap',
        }}
      >
        <div
          style={{
            padding: '12px 24px',
            borderRadius: 18,
            backgroundColor: 'rgba(245, 244, 239, 0.08)',
            border: '1px solid rgba(245, 244, 239, 0.2)',
            fontFamily: FONTS.heading,
            fontSize: 30,
            fontWeight: 700,
            color: MUTED,
          }}
        >
          Google Calendar • <span style={{ color: GREEN }}>€0</span>
        </div>
        <ArrowRight size={30} color={ORANGE} strokeWidth={2.8} />
        <div
          style={{
            padding: '12px 26px',
            borderRadius: 18,
            backgroundColor: `${RED}24`,
            border: `1.5px solid ${RED}`,
            fontFamily: FONTS.heading,
            fontSize: 30,
            fontWeight: 900,
            color: '#FCA5A5',
          }}
        >
          STRESS CONTINUO
        </div>
      </div>

      {/* Main 2-panel visual card: Google Calendar chaos + Steering Wheel Stress Meter */}
      <div
        style={{
          width: '100%',
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: 24,
        }}
      >
        {/* Left: Chaotic Google Calendar */}
        <div
          style={{
            borderRadius: 30,
            backgroundColor: CARD_BG,
            border: '1.5px solid rgba(245, 244, 239, 0.18)',
            padding: '28px 24px',
            display: 'flex',
            flexDirection: 'column',
            gap: 16,
            opacity: card1,
            transform: `translateY(${interpolate(card1, [0, 1], [30, 0])}px)`,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <Calendar size={24} color="#60A5FA" />
              <span style={{ fontFamily: FONTS.heading, fontSize: 22, fontWeight: 800, color: IVORY }}>
                Calendario
              </span>
            </div>
            <span
              style={{
                fontFamily: FONTS.mono,
                fontSize: 14,
                fontWeight: 700,
                color: RED,
                backgroundColor: `${RED}22`,
                padding: '4px 10px',
                borderRadius: 8,
              }}
            >
              7 AVVISI ?
            </span>
          </div>

          {/* Chaotic overlapping manual slots */}
          {[
            { time: '09:30', title: 'Panda? Chi la porta?', color: '#F59E0B', shake: 0 },
            { time: '10:00', title: '500 Marco / Giulia??', color: RED, shake: 1 },
            { time: '12:15', title: 'Ritiro ritardato (SMS)', color: '#60A5FA', shake: 0 },
            { time: '16:00', title: 'Confermata o no?!', color: RED, shake: 1 },
          ].map((ev, idx) => {
            const evSpring = spring({
              frame: Math.max(0, frame - (20 + idx * 12)),
              fps,
              config: SPRING_PRESETS.snappy,
            });
            const wobble = ev.shake ? Math.sin(frame * 0.4 + idx) * 2.5 : 0;
            return (
              <div
                key={ev.title}
                style={{
                  padding: '12px 14px',
                  borderRadius: 14,
                  backgroundColor: `${ev.color}1C`,
                  borderLeft: `5px solid ${ev.color}`,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 4,
                  opacity: evSpring,
                  transform: `translateX(${wobble}px) scale(${interpolate(evSpring, [0, 1], [0.9, 1])})`,
                }}
              >
                <span style={{ fontFamily: FONTS.mono, fontSize: 14, fontWeight: 700, color: ev.color }}>
                  {ev.time}
                </span>
                <span style={{ fontFamily: FONTS.heading, fontSize: 18, fontWeight: 700, color: IVORY }}>
                  {ev.title}
                </span>
              </div>
            );
          })}
        </div>

        {/* Right: Steering Wheel + Stress Meter Gauge */}
        <div
          style={{
            borderRadius: 30,
            backgroundColor: CARD_BG,
            border: `1.5px solid ${stressPct > 75 ? RED : 'rgba(255, 90, 31, 0.35)'}`,
            padding: '28px 24px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 14,
            opacity: card2,
            transform: `translateY(${interpolate(card2, [0, 1], [30, 0])}px)`,
            boxShadow: stressPct > 80 ? '0 0 40px rgba(239, 68, 68, 0.24)' : 'none',
          }}
        >
          <span
            style={{
              fontFamily: FONTS.mono,
              fontSize: 16,
              fontWeight: 700,
              color: '#FCA5A5',
              letterSpacing: '0.06em',
            }}
          >
            LIVELLO DI STRESS
          </span>

          {/* Custom SVG Gauge + Steering Wheel */}
          <svg viewBox="0 0 320 260" style={{ width: '100%', maxWidth: 300, height: 'auto' }}>
            {/* Gauge Track */}
            <path
              d="M 40 185 A 120 120 0 0 1 280 185"
              fill="none"
              stroke="rgba(245, 244, 239, 0.12)"
              strokeWidth={22}
              strokeLinecap="round"
            />
            {/* Colored Gauge Arc */}
            <path
              d="M 40 185 A 120 120 0 0 1 160 65"
              fill="none"
              stroke="#FACC15"
              strokeWidth={22}
              strokeLinecap="round"
              opacity={0.75}
            />
            <path
              d="M 160 65 A 120 120 0 0 1 280 185"
              fill="none"
              stroke={RED}
              strokeWidth={22}
              strokeLinecap="round"
            />

            {/* Animated Steering Wheel icon inside center */}
            <g transform={`translate(160, 165) rotate(${wheelAngle})`}>
              <circle cx={0} cy={0} r={42} fill="none" stroke={IVORY} strokeWidth={7} opacity={0.85} />
              <circle cx={0} cy={0} r={11} fill={ORANGE} />
              <line x1={-38} y1={0} x2={-11} y2={0} stroke={IVORY} strokeWidth={6} />
              <line x1={11} y1={0} x2={38} y2={0} stroke={IVORY} strokeWidth={6} />
              <line x1={0} y1={11} x2={0} y2={38} stroke={IVORY} strokeWidth={6} />
            </g>

            {/* Gauge Needle */}
            <g transform={`translate(160, 185) rotate(${needleDeg})`}>
              <polygon points="-5,0 5,0 0,-106" fill={RED} />
              <circle cx={0} cy={0} r={10} fill={IVORY} />
            </g>

            {/* Numeric readout */}
            <text
              x={160}
              y={242}
              textAnchor="middle"
              fill={stressPct > 75 ? RED : ORANGE}
              fontFamily={FONTS.mono}
              fontSize={36}
              fontWeight={900}
            >
              {stressPct}% STRESS
            </text>
          </svg>

          <div
            style={{
              padding: '10px 16px',
              borderRadius: 14,
              backgroundColor: `${RED}1F`,
              color: '#FCA5A5',
              fontFamily: FONTS.heading,
              fontSize: 18,
              fontWeight: 700,
              textAlign: 'center',
            }}
          >
            Paura di dimenticare qualcosa
          </div>
        </div>
      </div>

      {/* Real Client Quote Card */}
      <div
        style={{
          width: '100%',
          borderRadius: 28,
          backgroundColor: 'rgba(255, 90, 31, 0.1)',
          border: '1.5px solid rgba(255, 90, 31, 0.42)',
          padding: '28px 34px',
          display: 'flex',
          alignItems: 'flex-start',
          gap: 20,
          opacity: quoteIn,
          transform: `translateY(${interpolate(quoteIn, [0, 1], [24, 0])}px)`,
        }}
      >
        <Quote size={40} color={ORANGE} style={{ flexShrink: 0, marginTop: 4 }} />
        <p
          style={{
            margin: 0,
            fontFamily: FONTS.heading,
            fontSize: 32,
            fontWeight: 700,
            fontStyle: 'italic',
            lineHeight: 1.32,
            color: IVORY,
          }}
        >
          “Controllare ogni istante con la{' '}
          <span style={{ color: ORANGE }}>paura di aver dimenticato qualcosa</span>.”
        </p>
      </div>
    </SceneWrapper>
  );
};

/* ============================================================================
 * SCENE 3: OBJECTION (12s - 19s | frames 360 - 570)
 * Generic rigid software boxes vs warm SoftwaRent human touch ("La nostra coccola ✓")
 * ========================================================================== */

const Scene3Objection: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const coldEnter = spring({ frame: Math.max(0, frame - 12), fps, config: SPRING_PRESETS.snappy });
  const warmEnter = spring({ frame: Math.max(0, frame - 68), fps, config: SPRING_PRESETS.bouncy });
  const bottomQuote = spring({ frame: Math.max(0, frame - 108), fps, config: SPRING_PRESETS.smooth });

  const warmGlow = 0.5 + 0.5 * Math.sin(frame * 0.16);

  return (
    <SceneWrapper durationInFrames={210}>
      <PillTag
        text="LA PAURA DEI GESTIONALI"
        color={ORANGE}
        icon={<HeartHandshake size={20} color={ORANGE} strokeWidth={2.4} />}
      />

      {/* Quote 1 */}
      <h2
        style={{
          margin: 0,
          textAlign: 'center',
          fontFamily: FONTS.heading,
          fontSize: 42,
          fontWeight: 800,
          lineHeight: 1.22,
          color: IVORY,
        }}
      >
        “Non ci fidavamo dei gestionali: tutti{' '}
        <span style={{ color: '#9CA3AF' }}>troppo sistematici e uguali per tutti</span>.”
      </h2>

      {/* Visual Contrast: Cold Generic Boxes vs Warm SoftwaRent Human Touch */}
      <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: 24 }}>
        {/* Cold Generic Rigid Software Card */}
        <div
          style={{
            width: '100%',
            borderRadius: 28,
            backgroundColor: 'rgba(28, 30, 34, 0.9)',
            border: '1.5px solid rgba(156, 163, 175, 0.28)',
            padding: '28px 32px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 24,
            opacity: interpolate(coldEnter, [0, 1], [0, 0.82]),
            transform: `translateX(${interpolate(coldEnter, [0, 1], [-40, 0])}px)`,
          }}
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <Cpu size={24} color="#9CA3AF" />
              <span
                style={{
                  fontFamily: FONTS.mono,
                  fontSize: 18,
                  fontWeight: 700,
                  color: '#9CA3AF',
                  letterSpacing: '0.06em',
                }}
              >
                GESTIONALI STANDARD
              </span>
            </div>
            <span style={{ fontFamily: FONTS.heading, fontSize: 28, fontWeight: 800, color: '#D1D5DB' }}>
              Freddi, rigidi e identici per tutti
            </span>
          </div>

          {/* 3 rigid locked identical gray boxes */}
          <div style={{ display: 'flex', gap: 12 }}>
            {[1, 2, 3].map((box) => (
              <div
                key={box}
                style={{
                  width: 68,
                  height: 68,
                  borderRadius: 12,
                  backgroundColor: 'rgba(156, 163, 175, 0.12)',
                  border: '1.5px dashed rgba(156, 163, 175, 0.45)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Lock size={24} color="#9CA3AF" />
              </div>
            ))}
          </div>
        </div>

        {/* Warm SoftwaRent Human Touch Card */}
        <div
          style={{
            width: '100%',
            borderRadius: 32,
            background:
              'linear-gradient(135deg, rgba(255, 90, 31, 0.22) 0%, rgba(20, 18, 13, 0.96) 55%, rgba(34, 197, 94, 0.18) 100%)',
            border: `2px solid ${ORANGE}`,
            boxShadow: `0 24px 70px rgba(0, 0, 0, 0.7), 0 0 ${32 + warmGlow * 26}px rgba(255, 90, 31, 0.35)`,
            padding: '34px 36px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 24,
            opacity: warmEnter,
            transform: `scale(${interpolate(warmEnter, [0, 1], [0.88, 1])})`,
          }}
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <span
                style={{
                  padding: '6px 14px',
                  borderRadius: 999,
                  backgroundColor: ORANGE,
                  fontFamily: FONTS.mono,
                  fontSize: 16,
                  fontWeight: 800,
                  color: BG_DARK,
                }}
              >
                SOFTWARENT
              </span>
              <span
                style={{
                  padding: '6px 14px',
                  borderRadius: 999,
                  backgroundColor: `${GREEN}24`,
                  border: `1px solid ${GREEN}`,
                  fontFamily: FONTS.mono,
                  fontSize: 16,
                  fontWeight: 800,
                  color: GREEN,
                }}
              >
                SU MISURA ✓
              </span>
            </div>

            <div
              style={{
                fontFamily: FONTS.heading,
                fontSize: 36,
                fontWeight: 900,
                color: IVORY,
                lineHeight: 1.15,
              }}
            >
              La nostra “coccola” ✓
            </div>

            <span style={{ fontFamily: FONTS.heading, fontSize: 22, fontWeight: 600, color: MUTED }}>
              Automazione invisibile, calore umano intatto col cliente
            </span>
          </div>

          {/* Warm Glowing Heart-Handshake SVG Badge */}
          <div
            style={{
              width: 112,
              height: 112,
              borderRadius: 30,
              background: `linear-gradient(135deg, ${ORANGE} 0%, #FF844B 100%)`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
              boxShadow: `0 12px 34px rgba(255, 90, 31, 0.5)`,
              transform: `scale(${1 + warmGlow * 0.05})`,
            }}
          >
            <HeartHandshake size={58} color={BG_DARK} strokeWidth={2.2} />
          </div>
        </div>
      </div>

      {/* Bottom real quote */}
      <div
        style={{
          width: '100%',
          borderRadius: 24,
          backgroundColor: 'rgba(245, 244, 239, 0.06)',
          border: '1px solid rgba(245, 244, 239, 0.16)',
          padding: '24px 30px',
          textAlign: 'center',
          opacity: bottomQuote,
          transform: `translateY(${interpolate(bottomQuote, [0, 1], [20, 0])}px)`,
        }}
      >
        <p
          style={{
            margin: 0,
            fontFamily: FONTS.heading,
            fontSize: 29,
            fontWeight: 700,
            fontStyle: 'italic',
            color: IVORY,
            lineHeight: 1.32,
          }}
        >
          “Avevamo paura di perdere la nostra{' '}
          <span style={{ color: ORANGE }}>‘coccola’</span> con il cliente.”
        </p>
      </div>
    </SceneWrapper>
  );
};

/* ============================================================================
 * SCENE 4: SOLUTION & PROOF (19s - 28s | frames 570 - 840)
 * Passaggio "molto facile" + 2 funzioni insostituibili: Pianificazione + Logistica
 * ========================================================================== */

const Scene4Solution: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const headerIn = spring({ frame: Math.max(0, frame - 6), fps, config: SPRING_PRESETS.snappy });
  const ganttCardIn = spring({ frame: Math.max(0, frame - 18), fps, config: SPRING_PRESETS.snappy });
  const badgeZeroIn = spring({ frame: Math.max(0, frame - 98), fps, config: SPRING_PRESETS.bouncy });
  const logisticsCardIn = spring({ frame: Math.max(0, frame - 118), fps, config: SPRING_PRESETS.snappy });

  const ganttRows = [
    {
      car: 'Fiat 500',
      bars: [
        { label: 'Marco R.', left: 0, width: 42, color: ORANGE, delay: 32 },
        { label: 'Giulia V.', left: 45, width: 52, color: GREEN, delay: 56 },
      ],
    },
    {
      car: 'Jeep Avenger',
      bars: [
        { label: 'Luca B.', left: 8, width: 54, color: '#38BDF8', delay: 44 },
        { label: 'Sara T.', left: 65, width: 33, color: ORANGE, delay: 70 },
      ],
    },
    {
      car: 'Panda Hybrid',
      bars: [
        { label: 'Elena M.', left: 0, width: 34, color: GREEN, delay: 52 },
        { label: 'Paolo C.', left: 37, width: 48, color: '#A78BFA', delay: 78 },
      ],
    },
  ];

  const logisticsItems = [
    { time: '09:00', text: 'Consegna Aeroporto • Fiat 500', delay: 142 },
    { time: '11:30', text: 'Ritiro Stazione • Jeep Avenger', delay: 162 },
    { time: '15:00', text: 'Check-in Rapido • Panda Hybrid', delay: 182 },
  ];

  return (
    <SceneWrapper durationInFrames={270}>
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 14,
          opacity: headerIn,
        }}
      >
        <PillTag
          text='PASSAGGIO “MOLTO FACILE”'
          color={GREEN}
          icon={<Sparkles size={20} color={GREEN} strokeWidth={2.5} />}
        />
        <h2
          style={{
            margin: 0,
            textAlign: 'center',
            fontFamily: FONTS.heading,
            fontSize: 44,
            fontWeight: 900,
            color: IVORY,
            letterSpacing: '-0.02em',
          }}
        >
          Le 2 funzioni <span style={{ color: ORANGE }}>insostituibili</span>
        </h2>
      </div>

      {/* MODULE 1: PIANIFICAZIONE (Animated Gantt Chart) */}
      <div
        style={{
          width: '100%',
          borderRadius: 30,
          backgroundColor: CARD_BG,
          border: '1.5px solid rgba(255, 90, 31, 0.38)',
          padding: '28px 30px',
          display: 'flex',
          flexDirection: 'column',
          gap: 18,
          opacity: ganttCardIn,
          transform: `translateY(${interpolate(ganttCardIn, [0, 1], [28, 0])}px)`,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div
              style={{
                width: 44,
                height: 44,
                borderRadius: 12,
                backgroundColor: `${ORANGE}22`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <CalendarCheck2 size={24} color={ORANGE} />
            </div>
            <div>
              <div style={{ fontFamily: FONTS.heading, fontSize: 26, fontWeight: 900, color: IVORY }}>
                1. Pianificazione
              </div>
              <div style={{ fontFamily: FONTS.heading, fontSize: 18, color: MUTED }}>
                Auto che escono e come si incastrano
              </div>
            </div>
          </div>

          <div
            style={{
              padding: '8px 16px',
              borderRadius: 999,
              backgroundColor: `${GREEN}24`,
              border: `1.5px solid ${GREEN}`,
              fontFamily: FONTS.mono,
              fontSize: 16,
              fontWeight: 800,
              color: GREEN,
              opacity: badgeZeroIn,
              transform: `scale(${interpolate(badgeZeroIn, [0, 1], [0.7, 1])})`,
            }}
          >
            0 CONFLITTI ✓
          </div>
        </div>

        {/* Gantt Day Header */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '170px 1fr',
            gap: 14,
            paddingBottom: 6,
            borderBottom: '1px solid rgba(245, 244, 239, 0.1)',
          }}
        >
          <span style={{ fontFamily: FONTS.mono, fontSize: 14, color: MUTED }}>FLOTTA</span>
          <div style={{ display: 'flex', justifyContent: 'space-between', paddingRight: 10 }}>
            {['LUN', 'MAR', 'MER', 'GIO', 'VEN', 'SAB'].map((d) => (
              <span key={d} style={{ fontFamily: FONTS.mono, fontSize: 14, fontWeight: 700, color: MUTED }}>
                {d}
              </span>
            ))}
          </div>
        </div>

        {/* Gantt Rows with snapping bars */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          {ganttRows.map((row) => (
            <div
              key={row.car}
              style={{
                display: 'grid',
                gridTemplateColumns: '170px 1fr',
                alignItems: 'center',
                gap: 14,
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <Car size={18} color={ORANGE} />
                <span style={{ fontFamily: FONTS.heading, fontSize: 19, fontWeight: 700, color: IVORY }}>
                  {row.car}
                </span>
              </div>
              <div
                style={{
                  position: 'relative',
                  height: 44,
                  borderRadius: 12,
                  backgroundColor: 'rgba(245, 244, 239, 0.05)',
                  overflow: 'hidden',
                }}
              >
                {row.bars.map((bar) => {
                  const snap = spring({
                    frame: Math.max(0, frame - bar.delay),
                    fps,
                    config: SPRING_PRESETS.snappy,
                  });
                  const slideX = interpolate(snap, [0, 1], [65, 0]);
                  return (
                    <div
                      key={bar.label}
                      style={{
                        position: 'absolute',
                        top: 5,
                        bottom: 5,
                        left: `${bar.left}%`,
                        width: `${bar.width}%`,
                        borderRadius: 9,
                        backgroundColor: bar.color,
                        display: 'flex',
                        alignItems: 'center',
                        paddingLeft: 12,
                        opacity: snap,
                        transform: `translateX(${slideX}px) scaleX(${interpolate(snap, [0, 1], [0.82, 1])})`,
                        boxShadow: `0 4px 14px ${bar.color}55`,
                      }}
                    >
                      <span
                        style={{
                          fontFamily: FONTS.heading,
                          fontSize: 16,
                          fontWeight: 800,
                          color: BG_DARK,
                          whiteSpace: 'nowrap',
                        }}
                      >
                        {bar.label}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* MODULE 2: LOGISTICA (Daily Timeline Checklist) */}
      <div
        style={{
          width: '100%',
          borderRadius: 30,
          backgroundColor: CARD_BG,
          border: '1.5px solid rgba(34, 197, 94, 0.38)',
          padding: '26px 30px',
          display: 'flex',
          flexDirection: 'column',
          gap: 16,
          opacity: logisticsCardIn,
          transform: `translateY(${interpolate(logisticsCardIn, [0, 1], [28, 0])}px)`,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <div
            style={{
              width: 44,
              height: 44,
              borderRadius: 12,
              backgroundColor: `${GREEN}22`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <MapPin size={24} color={GREEN} />
          </div>
          <div>
            <div style={{ fontFamily: FONTS.heading, fontSize: 26, fontWeight: 900, color: IVORY }}>
              2. Logistica
            </div>
            <div style={{ fontFamily: FONTS.heading, fontSize: 18, color: MUTED }}>
              Programma completo e chiaro dei giorni
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {logisticsItems.map((item) => {
            const checkSpring = spring({
              frame: Math.max(0, frame - item.delay),
              fps,
              config: SPRING_PRESETS.bouncy,
            });
            return (
              <div
                key={item.time}
                style={{
                  padding: '14px 18px',
                  borderRadius: 16,
                  backgroundColor: 'rgba(245, 244, 239, 0.05)',
                  border: `1px solid ${checkSpring > 0.5 ? `${GREEN}66` : 'rgba(245, 244, 239, 0.1)'}`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                  <span
                    style={{
                      fontFamily: FONTS.mono,
                      fontSize: 18,
                      fontWeight: 800,
                      color: ORANGE,
                      backgroundColor: `${ORANGE}1F`,
                      padding: '4px 12px',
                      borderRadius: 8,
                    }}
                  >
                    {item.time}
                  </span>
                  <span style={{ fontFamily: FONTS.heading, fontSize: 21, fontWeight: 700, color: IVORY }}>
                    {item.text}
                  </span>
                </div>
                <div style={{ transform: `scale(${checkSpring})`, opacity: checkSpring }}>
                  <CheckCircle2 size={28} color={GREEN} strokeWidth={2.5} />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </SceneWrapper>
  );
};

/* ============================================================================
 * SCENE 5: KILLER RESULT & CTA (28s - 35s | frames 840 - 1050)
 * 5–6 ORE / GIORNO + "È come se la nostra mente fosse in quel sistema." + CTA
 * ========================================================================== */

const Scene5ResultCTA: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const counterSpring = spring({ frame: Math.max(0, frame - 8), fps, config: SPRING_PRESETS.bouncy });
  const quoteSpring = spring({ frame: Math.max(0, frame - 52), fps, config: SPRING_PRESETS.smooth });
  const ctaSpring = spring({ frame: Math.max(0, frame - 92), fps, config: SPRING_PRESETS.snappy });

  // Animated count-up from 0 -> 5 and 0 -> 6
  const lowHrs = Math.round(
    interpolate(frame, [8, 42], [0, 5], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
  );
  const highHrs = Math.round(
    interpolate(frame, [12, 48], [0, 6], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
  );

  const glowPulse = 0.5 + 0.5 * Math.sin(frame * 0.16);

  return (
    <SceneWrapper durationInFrames={210}>
      <PillTag
        text="RISULTATO CONCRETO"
        color={GREEN}
        icon={<Clock size={20} color={GREEN} strokeWidth={2.6} />}
      />

      {/* Big Animated Hero Counter */}
      <div
        style={{
          width: '100%',
          borderRadius: 36,
          background:
            'linear-gradient(180deg, rgba(34, 197, 94, 0.16) 0%, rgba(20, 18, 13, 0.94) 100%)',
          border: `2px solid ${GREEN}`,
          boxShadow: `0 24px 80px rgba(0, 0, 0, 0.75), 0 0 ${40 + glowPulse * 25}px rgba(34, 197, 94, 0.3)`,
          padding: '38px 34px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 10,
          transform: `scale(${interpolate(counterSpring, [0, 1], [0.85, 1])})`,
          opacity: counterSpring,
        }}
      >
        <div
          style={{
            fontFamily: FONTS.heading,
            fontSize: 112,
            fontWeight: 900,
            lineHeight: 0.95,
            letterSpacing: '-0.04em',
            color: IVORY,
            textShadow: '0 0 36px rgba(34, 197, 94, 0.45)',
          }}
        >
          {lowHrs}–{highHrs}{' '}
          <span style={{ color: GREEN }}>ORE</span>
        </div>
        <div
          style={{
            fontFamily: FONTS.mono,
            fontSize: 27,
            fontWeight: 800,
            color: ORANGE,
            letterSpacing: '0.1em',
          }}
        >
          RISPARMIATE OGNI GIORNO
        </div>
      </div>

      {/* Glowing Killer Quote Card */}
      <div
        style={{
          width: '100%',
          borderRadius: 32,
          backgroundColor: 'rgba(20, 18, 13, 0.94)',
          border: `2px solid ${ORANGE}`,
          boxShadow: `0 24px 70px rgba(0, 0, 0, 0.75), 0 0 ${30 + glowPulse * 28}px rgba(255, 90, 31, 0.34)`,
          padding: '36px 38px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 18,
          textAlign: 'center',
          opacity: quoteSpring,
          transform: `translateY(${interpolate(quoteSpring, [0, 1], [28, 0])}px)`,
        }}
      >
        <Quote size={42} color={ORANGE} />
        <p
          style={{
            margin: 0,
            fontFamily: FONTS.heading,
            fontSize: 40,
            fontWeight: 800,
            fontStyle: 'italic',
            lineHeight: 1.24,
            color: IVORY,
          }}
        >
          “È come se la nostra mente fosse in quel sistema.”
        </p>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 10,
            fontFamily: FONTS.mono,
            fontSize: 17,
            fontWeight: 700,
            color: MUTED,
          }}
        >
          <User size={18} color={ORANGE} />
          <span>CLIENTE REALE • NOLEGGIO AUTO</span>
        </div>
      </div>

      {/* SoftwaRent CTA Button */}
      <div
        style={{
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 14,
          opacity: ctaSpring,
          transform: `scale(${interpolate(ctaSpring, [0, 1], [0.9, 1]) * (1 + glowPulse * 0.025)})`,
        }}
      >
        <div
          style={{
            padding: '24px 44px',
            borderRadius: 999,
            background: `linear-gradient(90deg, ${ORANGE} 0%, #FF7A38 100%)`,
            boxShadow: `0 16px 46px rgba(255, 90, 31, 0.55)`,
            display: 'inline-flex',
            alignItems: 'center',
            gap: 16,
          }}
        >
          <span
            style={{
              fontFamily: FONTS.heading,
              fontSize: 31,
              fontWeight: 900,
              color: BG_DARK,
              letterSpacing: '-0.01em',
            }}
          >
            Consulenza gratuita di 20 min
          </span>
          <ArrowRight size={32} color={BG_DARK} strokeWidth={3} />
        </div>

        <span
          style={{
            fontFamily: FONTS.mono,
            fontSize: 18,
            fontWeight: 700,
            color: MUTED,
            letterSpacing: '0.08em',
          }}
        >
          SOFTWARENT • AUTOMAZIONE NOLEGGIO AUTO
        </span>
      </div>
    </SceneWrapper>
  );
};

/* ============================================================================
 * MAIN COMPOSITION
 * ========================================================================== */

export const SoftwaRentTestimonianza1: React.FC = () => {
  return (
    <AbsoluteFill
      style={{
        backgroundColor: BG_DARK,
        fontFamily: FONTS.heading,
        overflow: 'hidden',
      }}
    >
      <SquareGridBackdrop />
      <StoryHeaderChrome />

      {/* Scene 1: Hook (0s - 5s) */}
      <Sequence from={0} durationInFrames={150}>
        <Scene1Hook />
      </Sequence>

      {/* Scene 2: Problem (5s - 12s) */}
      <Sequence from={150} durationInFrames={210}>
        <Scene2Problem />
      </Sequence>

      {/* Scene 3: Objection (12s - 19s) */}
      <Sequence from={360} durationInFrames={210}>
        <Scene3Objection />
      </Sequence>

      {/* Scene 4: Solution & Proof (19s - 28s) */}
      <Sequence from={570} durationInFrames={270}>
        <Scene4Solution />
      </Sequence>

      {/* Scene 5: Killer Result & CTA (28s - 35s) */}
      <Sequence from={840} durationInFrames={210}>
        <Scene5ResultCTA />
      </Sequence>

      {/* Subtle UI & Transition SFX (all verified on disk in public/testimonianza1/) */}
      <Sequence from={0} durationInFrames={20}>
        <Audio src={staticFile('testimonianza1/whoosh.wav')} volume={0.35} />
      </Sequence>
      <Sequence from={58} durationInFrames={25}>
        <Audio src={staticFile('testimonianza1/alert_hit.wav')} volume={0.5} />
      </Sequence>

      <Sequence from={150} durationInFrames={20}>
        <Audio src={staticFile('testimonianza1/whoosh.wav')} volume={0.32} />
      </Sequence>
      <Sequence from={184} durationInFrames={15}>
        <Audio src={staticFile('testimonianza1/pop.wav')} volume={0.3} />
      </Sequence>

      <Sequence from={360} durationInFrames={20}>
        <Audio src={staticFile('testimonianza1/whoosh.wav')} volume={0.32} />
      </Sequence>
      <Sequence from={428} durationInFrames={25}>
        <Audio src={staticFile('testimonianza1/chime.wav')} volume={0.38} />
      </Sequence>

      <Sequence from={570} durationInFrames={20}>
        <Audio src={staticFile('testimonianza1/whoosh.wav')} volume={0.32} />
      </Sequence>
      <Sequence from={602} durationInFrames={15}>
        <Audio src={staticFile('testimonianza1/snap.wav')} volume={0.32} />
      </Sequence>
      <Sequence from={626} durationInFrames={15}>
        <Audio src={staticFile('testimonianza1/snap.wav')} volume={0.32} />
      </Sequence>
      <Sequence from={648} durationInFrames={15}>
        <Audio src={staticFile('testimonianza1/snap.wav')} volume={0.32} />
      </Sequence>
      <Sequence from={668} durationInFrames={25}>
        <Audio src={staticFile('testimonianza1/chime.wav')} volume={0.36} />
      </Sequence>

      <Sequence from={840} durationInFrames={20}>
        <Audio src={staticFile('testimonianza1/whoosh.wav')} volume={0.32} />
      </Sequence>
      <Sequence from={852} durationInFrames={45}>
        <Audio src={staticFile('testimonianza1/success_chord.wav')} volume={0.45} />
      </Sequence>
      <Sequence from={932} durationInFrames={15}>
        <Audio src={staticFile('testimonianza1/pop.wav')} volume={0.32} />
      </Sequence>
    </AbsoluteFill>
  );
};
