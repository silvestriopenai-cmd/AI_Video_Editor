import React from 'react';
import {
  AbsoluteFill,
  Audio,
  interpolate,
  Sequence,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { FONTS, SAFE_ZONES } from '../constants';
import { SOFTWARENT_0214_WORDS } from '../softwarent0214Words';

export const SOFTWARENT_0214_THREE_TEST_FRAMES = 300; // 10s @ 30fps

/**
 * Capital Case style hand-drawn vector character:
 * oversized round peach head, crisp dark ink outlines, subtle cel-shading,
 * expressive eyebrows/eyes/mouth, hair/nightcap, and compact rounded suit/pajamas.
 */
export const CapitalCaseCharacter: React.FC<{
  x: number;
  y: number;
  scale?: number;
  outfit?: 'suit' | 'pajamas';
  coatColor?: string;
  tieColor?: string;
  hairColor?: string;
  sleeping?: boolean;
  nightcap?: boolean;
  mood?: 'calm' | 'sad' | 'happy';
  wave?: number;
}> = ({
  x,
  y,
  scale = 1,
  outfit = 'suit',
  coatColor = '#2A2F3A',
  tieColor = '#EF4444',
  hairColor = '#2B211B',
  sleeping = false,
  nightcap = false,
  mood = 'calm',
  wave = 0,
}) => {
  const ink = '#161412';
  const skin = '#F3C7A3';
  const skinShade = '#E0AC84';

  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      {/* Short Legs & Rounded Shoes */}
      <rect x="-20" y="66" width="14" height="30" rx="5" fill="#1E222B" stroke={ink} strokeWidth="3" />
      <rect x="6" y="66" width="14" height="30" rx="5" fill="#1E222B" stroke={ink} strokeWidth="3" />
      <ellipse cx="-14" cy="97" rx="10" ry="5.5" fill="#121318" stroke={ink} strokeWidth="2.8" />
      <ellipse cx="14" cy="97" rx="10" ry="5.5" fill="#121318" stroke={ink} strokeWidth="2.8" />

      {/* Arms (behind/beside torso) with round peach hands */}
      <g>
        <line
          x1="-24"
          y1="14"
          x2={-42}
          y2={54 - wave * 34}
          stroke={ink}
          strokeWidth="15"
          strokeLinecap="round"
        />
        <line
          x1="-24"
          y1="14"
          x2={-42}
          y2={54 - wave * 34}
          stroke={coatColor}
          strokeWidth="9.5"
          strokeLinecap="round"
        />
        <circle cx={-42} cy={54 - wave * 34} r="7" fill={skin} stroke={ink} strokeWidth="2.8" />

        <line
          x1="24"
          y1="14"
          x2={42}
          y2={54 - wave * 34}
          stroke={ink}
          strokeWidth="15"
          strokeLinecap="round"
        />
        <line
          x1="24"
          y1="14"
          x2={42}
          y2={54 - wave * 34}
          stroke={coatColor}
          strokeWidth="9.5"
          strokeLinecap="round"
        />
        <circle cx={42} cy={54 - wave * 34} r="7" fill={skin} stroke={ink} strokeWidth="2.8" />
      </g>

      {/* Compact Rounded Torso (no neck, Capital Case silhouette) */}
      <path
        d="M-25 4 C-27 -3, 27 -3, 25 4 L33 66 C33 73, -33 73, -33 66 Z"
        fill={coatColor}
        stroke={ink}
        strokeWidth="3.2"
        strokeLinejoin="round"
      />

      {/* Suit shirt V-neck + tie OR Pajama buttons */}
      {outfit === 'suit' ? (
        <>
          <polygon points="-11,2 11,2 0,28" fill="#F8FAFC" stroke={ink} strokeWidth="2.2" strokeLinejoin="round" />
          <polygon points="-3.5,8 3.5,8 5,32 0,39 -5,32" fill={tieColor} stroke={ink} strokeWidth="1.8" strokeLinejoin="round" />
        </>
      ) : (
        <>
          <line x1="0" y1="6" x2="0" y2="66" stroke={ink} strokeWidth="2.2" />
          <circle cx="5" cy="22" r="2.2" fill="#F8FAFC" />
          <circle cx="5" cy="38" r="2.2" fill="#F8FAFC" />
          <circle cx="5" cy="54" r="2.2" fill="#F8FAFC" />
        </>
      )}

      {/* Oversized Round Peach Head */}
      <circle cx="0" cy="-32" r="37" fill={skin} stroke={ink} strokeWidth="3.4" />
      {/* Subtle Capital Case cel-shadow on lower-right cheek */}
      <path
        d="M18 -58 A 35 35 0 0 1 12 2 A 34 34 0 0 0 18 -58 Z"
        fill={skinShade}
        opacity="0.7"
      />

      {/* Hair (unless wearing nightcap) */}
      {!nightcap && (
        <path
          d="M-36 -38 C-38 -68, -14 -75, 4 -73 C24 -71, 38 -58, 36 -36 C30 -47, 16 -53, -2 -51 C-18 -49, -28 -44, -36 -38 Z"
          fill={hairColor}
          stroke={ink}
          strokeWidth="3"
          strokeLinejoin="round"
        />
      )}

      {/* Expressive Face */}
      {!sleeping ? (
        <>
          {/* Small dark oval eyes */}
          <ellipse cx="-12" cy="-33" rx="3.4" ry="4.8" fill={ink} />
          <ellipse cx="12" cy="-33" rx="3.4" ry="4.8" fill={ink} />
          {/* Tiny subtle nose */}
          <path d="M-1 -27 Q4 -23 -1 -20" stroke="#C58B63" strokeWidth="2.2" fill="none" strokeLinecap="round" />

          {mood === 'sad' && (
            <>
              {/* Furrowed/worried eyebrows */}
              <path d="M-21 -42 L-6 -45" stroke={ink} strokeWidth="3" strokeLinecap="round" />
              <path d="M21 -42 L6 -45" stroke={ink} strokeWidth="3" strokeLinecap="round" />
              {/* Open worried frown (classic Capital Case) */}
              <path
                d="M-10 -11 C-6 -19, 6 -19, 10 -11 C6 -13, -6 -13, -10 -11 Z"
                fill="#4A1D1D"
                stroke={ink}
                strokeWidth="2.4"
                strokeLinejoin="round"
              />
            </>
          )}
          {mood === 'happy' && (
            <>
              <path d="M-19 -44 Q-12 -48 -6 -44" stroke={ink} strokeWidth="2.6" fill="none" strokeLinecap="round" />
              <path d="M6 -44 Q12 -48 19 -44" stroke={ink} strokeWidth="2.6" fill="none" strokeLinecap="round" />
              <path
                d="M-11 -16 Q0 -4 11 -16 Z"
                fill="#4A1D1D"
                stroke={ink}
                strokeWidth="2.4"
                strokeLinejoin="round"
              />
            </>
          )}
          {mood === 'calm' && (
            <path d="M-7 -15 Q0 -11 7 -15" stroke={ink} strokeWidth="2.5" fill="none" strokeLinecap="round" />
          )}
        </>
      ) : (
        <>
          {/* Sleeping closed curved eyes */}
          <path d="M-19 -33 Q-12 -27 -5 -33" stroke={ink} strokeWidth="2.8" fill="none" strokeLinecap="round" />
          <path d="M5 -33 Q12 -27 19 -33" stroke={ink} strokeWidth="2.8" fill="none" strokeLinecap="round" />
          <path d="M-1 -27 Q4 -23 -1 -20" stroke="#C58B63" strokeWidth="2.2" fill="none" strokeLinecap="round" />
          <ellipse cx="0" cy="-14" rx="4.5" ry="3.2" fill="#4A1D1D" stroke={ink} strokeWidth="2" />
        </>
      )}

      {/* Nightcap (Beat 1 sleeping) */}
      {nightcap && (
        <g transform="translate(-2, -55) rotate(-18)">
          <path d="M-32 10 C-22 -38, 22 -38, 32 10 Z" fill="#E04E18" stroke={ink} strokeWidth="3.2" strokeLinejoin="round" />
          <rect x="-34" y="4" width="68" height="12" rx="6" fill="#F8FAFC" stroke={ink} strokeWidth="2.8" />
          <circle cx="2" cy="-34" r="9" fill="#F8FAFC" stroke={ink} strokeWidth="2.8" />
        </g>
      )}
    </g>
  );
};

/**
 * Capital Case style detailed vector car
 */
export const VectorCar: React.FC<{ x: number; y: number; color: string; lit?: boolean; scale?: number }> = ({
  x,
  y,
  color,
  lit = false,
  scale = 1,
}) => (
  <g transform={`translate(${x}, ${y}) scale(${scale})`}>
    {lit && <polygon points="150,24 235,-4 235,54" fill="rgba(255, 214, 102, 0.16)" />}
    <path
      d="M10 34 L28 10 C34 2, 44 0, 58 0 L102 0 C114 0, 124 6, 132 18 L152 28 C158 31, 160 38, 160 48 L160 58 C160 63, 155 66, 148 66 L10 66 C4 66, 0 61, 0 54 L0 42 C0 37, 4 34, 10 34 Z"
      fill={color}
      stroke="#0A0C12"
      strokeWidth="3"
    />
    <path d="M36 10 L72 10 L72 28 L24 28 Z" fill={lit ? '#24344D' : '#141923'} stroke="#0A0C12" strokeWidth="2" />
    <path d="M78 10 L106 10 C114 10, 120 15, 126 28 L78 28 Z" fill={lit ? '#24344D' : '#141923'} stroke="#0A0C12" strokeWidth="2" />
    <circle cx="34" cy="66" r="15" fill="#14161D" stroke="#64748B" strokeWidth="4" />
    <circle cx="126" cy="66" r="15" fill="#14161D" stroke="#64748B" strokeWidth="4" />
    <circle cx="152" cy="42" r="5" fill={lit ? '#FFD166' : '#334155'} />
  </g>
);

export const SoftwaRent0214ThreeTest: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const currentSec = frame / fps;
  const safe = SAFE_ZONES.vertical9x16;

  // Ricks Clips style: 1-3 word bold captions without dark box
  const first10Words = SOFTWARENT_0214_WORDS.filter((w) => w.start < 10.0);
  const chunks: { words: typeof first10Words; start: number; end: number }[] = [];
  for (let i = 0; i < first10Words.length; i += 3) {
    const slice = first10Words.slice(i, i + 3);
    chunks.push({ words: slice, start: slice[0].start, end: slice[slice.length - 1].end });
  }
  const activeChunk = chunks.find((c) => currentSec >= c.start - 0.04 && currentSec <= c.end + 0.12);

  // Beat timings: 0..72 (bedroom 02:14), 72..195 (two distant car rentals), 195..300 (night city -> AI automation)
  const breath = Math.sin(frame * 0.22) * 3;
  const phoneBuzz = Math.sin(frame * 1.9) * 3;
  const z1 = (frame * 2.1) % 70;
  const z2 = ((frame + 22) * 2.1) % 70;
  const z3 = ((frame + 44) * 2.1) % 70;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#1E2533',
        fontFamily: FONTS.heading,
        translate: '50.6px 0px'
      }}
    >
      {/* BEAT 1 (0..2.4s, frames 0..72): Capital Case Hand-Drawn Night Bedroom */}
      {frame < 72 && (() => {
        const camZoom = interpolate(frame, [0, 72], [1.0, 1.08], { extrapolateRight: 'clamp' });
        return (
          <svg
            width="1080"
            height="1920"
            viewBox="0 0 1080 1920"
            style={{ transform: `scale(${camZoom})`, transformOrigin: '50% 52%' }}
          >
            <defs>
              <linearGradient id="bedWall" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#2A3346" />
                <stop offset="100%" stopColor="#1E2533" />
              </linearGradient>
            </defs>
            {/* Bedroom Wall, Wainscoting & Wooden Floor */}
            <rect width="1080" height="1440" fill="url(#bedWall)" />
            <rect y="1020" width="1080" height="420" fill="#232A3A" stroke="#161412" strokeWidth="4" />
            <rect y="1440" width="1080" height="480" fill="#5A4230" stroke="#161412" strokeWidth="5" />

            {/* Hand-Drawn Moonlit Window */}
            <g transform="translate(110, 310)">
              <rect width="290" height="360" rx="10" fill="#172033" stroke="#161412" strokeWidth="6" />
              <rect x="12" y="12" width="266" height="336" rx="4" fill="none" stroke="#4A5568" strokeWidth="8" />
              <circle cx="210" cy="95" r="40" fill="#FDE68A" />
              <circle cx="226" cy="86" r="34" fill="#172033" />
              <line x1="145" y1="12" x2="145" y2="348" stroke="#4A5568" strokeWidth="10" />
              <line x1="12" y1="180" x2="278" y2="180" stroke="#4A5568" strokeWidth="10" />
            </g>

            {/* Capital Case Wall Clock 02:14 */}
            <g transform="translate(560, 390)">
              <rect width="380" height="145" rx="16" fill="#22252E" stroke="#161412" strokeWidth="6" />
              <rect x="14" y="14" width="352" height="117" rx="10" fill="#14161C" stroke="#3F4451" strokeWidth="3" />
              <text
                x="190"
                y="98"
                textAnchor="middle"
                fill="#F97316"
                fontFamily="monospace"
                fontSize="78"
                fontWeight="900"
              >
                02:14
              </text>
            </g>

            {/* Bed + Sleeping Capital Case Character */}
            <g transform="translate(110, 880)">
              <rect x="0" y="0" width="38" height="480" rx="8" fill="#6B4C35" stroke="#161412" strokeWidth="5" />
              <rect x="32" y="340" width="658" height="130" rx="10" fill="#6B4C35" stroke="#161412" strokeWidth="5" />
              <rect x="46" y="210" width="180" height="110" rx="22" fill="#E5E7EB" stroke="#161412" strokeWidth="4.5" />

              {/* Sleeping character upper body */}
              <g transform={`translate(185, 255) rotate(-72)`}>
                <CapitalCaseCharacter x={0} y={0} scale={1.75} outfit="pajamas" coatColor="#D95326" sleeping nightcap />
              </g>

              {/* Warm Blanket */}
              <rect
                x="210"
                y={220 + breath}
                width="480"
                height="165"
                rx="24"
                fill="#C2410C"
                stroke="#161412"
                strokeWidth="5"
              />
              <rect x="210" y={220 + breath} width="72" height="165" rx="10" fill="#FDBA74" stroke="#161412" strokeWidth="4.5" />

              {/* Floating Z z z */}
              <text x="190" y={135 - z1} fill="#FDE68A" stroke="#161412" strokeWidth="1.5" fontSize="48" fontWeight="900" opacity={1 - z1 / 70}>Z</text>
              <text x="240" y={105 - z2} fill="#FDE68A" stroke="#161412" strokeWidth="1.2" fontSize="38" fontWeight="800" opacity={1 - z2 / 70}>z</text>
              <text x="280" y={80 - z3} fill="#FDE68A" stroke="#161412" strokeWidth="1" fontSize="28" fontWeight="800" opacity={1 - z3 / 70}>z</text>
            </g>

            {/* Nightstand + Buzzing Phone */}
            <g transform="translate(835, 1100)">
              <rect width="165" height="260" rx="10" fill="#6B4C35" stroke="#161412" strokeWidth="5" />
              <rect x="20" y="24" width="125" height="60" rx="4" fill="#593E2B" stroke="#161412" strokeWidth="3" />
              <g transform={`translate(${54 + phoneBuzz}, -38)`}>
                <rect width="62" height="40" rx="8" fill="#EF4444" stroke="#161412" strokeWidth="4" />
                <text x="31" y="-16" textAnchor="middle" fill="#FCA5A5" stroke="#161412" strokeWidth="1.5" fontSize="28" fontWeight="900">
                  LING!
                </text>
              </g>
            </g>
          </svg>
        );
      })()}

      {/* BEAT 2 (2.4..6.5s, frames 72..195): Capital Case Street — Two Distant Car Rentals */}
      {frame >= 72 && frame < 195 && (() => {
        const localF = frame - 72;
        const panX = interpolate(localF, [0, 123], [-22, 22], { extrapolateRight: 'clamp' });
        const lostPop = spring({ frame: localF, fps, config: { damping: 12, stiffness: 150 } });
        const gainPop = spring({ frame: Math.max(0, localF - 68), fps, config: { damping: 12, stiffness: 150 } });

        return (
          <svg
            width="1080"
            height="1920"
            viewBox="0 0 1080 1920"
            style={{ transform: `translateX(${panX}px) scale(1.06)` }}
          >
            <defs>
              <linearGradient id="nightSky" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#222B3B" />
                <stop offset="100%" stopColor="#344156" />
              </linearGradient>
            </defs>
            {/* Muted Capital Case Night Sky & Ink-Outlined Skyline */}
            <rect width="1080" height="1220" fill="url(#nightSky)" />
            <circle cx="880" cy="300" r="52" fill="#FDE68A" stroke="#161412" strokeWidth="4" opacity="0.95" />
            {[
              [30, 610, 150, 610],
              [195, 690, 130, 530],
              [345, 570, 160, 650],
              [535, 650, 140, 570],
              [695, 550, 170, 670],
              [885, 640, 165, 580],
            ].map(([bx, by, bw, bh], i) => (
              <g key={i}>
                <rect x={bx} y={by} width={bw} height={bh} fill="#283244" stroke="#161412" strokeWidth="4" />
                <rect x={bx + 22} y={by + 35} width={bw - 44} height={24} fill="#1E2533" />
                <rect x={bx + 22} y={by + 85} width={bw - 44} height={24} fill="#1E2533" />
              </g>
            ))}

            {/* Sidewalk & Asphalt Street */}
            <rect y="1220" width="1080" height="65" fill="#64748B" stroke="#161412" strokeWidth="4" />
            <rect y="1285" width="1080" height="635" fill="#2B303A" stroke="#161412" strokeWidth="4" />
            <line x1="0" y1="1520" x2="1080" y2="1520" stroke="#CBD5E1" strokeWidth="8" strokeDasharray="44 36" />

            {/* LEFT AUTONOLEGGIO (CHIUSO -450 €) */}
            <g transform="translate(55, 860)">
              <rect width="410" height="360" rx="10" fill="#3B4252" stroke="#161412" strokeWidth="6" />
              <rect x="-15" y="-26" width="440" height="58" rx="8" fill="#2E3440" stroke="#161412" strokeWidth="5" />
              <text x="205" y="13" textAnchor="middle" fill="#F87171" fontSize="30" fontWeight="900">CHIUSO</text>
              <rect x="45" y="110" width="320" height="230" rx="6" fill="#1E232D" stroke="#161412" strokeWidth="4.5" />
              <VectorCar x={40} y={295} color="#4C566A" scale={1.1} />
              <VectorCar x={210} y={295} color="#3B4252" scale={1.1} />
              <CapitalCaseCharacter
                x={385}
                y={220}
                scale={1.08}
                outfit="suit"
                coatColor="#2D3340"
                tieColor="#EF4444"
                hairColor="#4B5563"
                mood="sad"
              />

              {/* -450 € Capital Case Callout */}
              <g transform={`translate(205, -95) scale(${lostPop})`}>
                <rect x="-120" y="-44" width="240" height="76" rx="14" fill="#FEE2E2" stroke="#161412" strokeWidth="5" />
                <text x="0" y="12" textAnchor="middle" fill="#DC2626" fontSize="48" fontWeight="900">-450 €</text>
              </g>
            </g>

            {/* RIGHT AUTONOLEGGIO (APERTO 24/7 +450 €) */}
            <g transform="translate(615, 860)">
              <rect width="410" height="360" rx="10" fill="#D8CBB8" stroke="#161412" strokeWidth="6" />
              <rect x="-15" y="-26" width="440" height="58" rx="8" fill="#F97316" stroke="#161412" strokeWidth="5" />
              <text x="205" y="13" textAnchor="middle" fill="#161412" fontSize="28" fontWeight="900">APERTO 24/7</text>
              <rect x="40" y="110" width="330" height="230" rx="6" fill="#FDE68A" stroke="#161412" strokeWidth="4.5" />
              <VectorCar x={30} y={295} color="#EA580C" lit scale={1.1} />
              <VectorCar x={200} y={295} color="#16A34A" lit scale={1.1} />
              <CapitalCaseCharacter
                x={25}
                y={220}
                scale={1.08}
                outfit="suit"
                coatColor="#1E293B"
                tieColor="#22C55E"
                hairColor="#2B211B"
                mood="happy"
                wave={1}
              />

              {/* +450 € Capital Case Callout */}
              <g transform={`translate(205, -95) scale(${gainPop})`}>
                <rect x="-125" y="-44" width="250" height="76" rx="14" fill="#DCFCE7" stroke="#161412" strokeWidth="5" />
                <text x="0" y="12" textAnchor="middle" fill="#15803D" fontSize="48" fontWeight="900">+450 €</text>
              </g>
            </g>

            {/* Flying Gold Coins Arc Left -> Right */}
            {Array.from({ length: 7 }, (_, i) => {
              const startF = 10 + i * 9;
              const prog = interpolate(localF, [startF, startF + 40], [0, 1], {
                extrapolateLeft: 'clamp',
                extrapolateRight: 'clamp',
              });
              if (prog <= 0 || prog >= 1) return null;
              const cx = interpolate(prog, [0, 1], [260, 820]);
              const cy = 830 - Math.sin(prog * Math.PI) * 340;
              return (
                <g key={i} transform={`translate(${cx}, ${cy})`}>
                  <circle r="28" fill="#FBBF24" stroke="#161412" strokeWidth="4.5" />
                  <text y="10" textAnchor="middle" fill="#78350F" fontSize="30" fontWeight="900">€</text>
                </g>
              );
            })}
          </svg>
        );
      })()}

      {/* BEAT 3 (6.5..10.0s, frames 195..300): Capital Case Showroom + Paper-Style Notification Cards */}
      {frame >= 195 && (() => {
        const localF = frame - 195;
        const orbScale = spring({ frame: localF, fps, config: { damping: 12, stiffness: 140 } });
        const msg1 = spring({ frame: Math.max(0, localF - 12), fps, config: { damping: 14, stiffness: 160 } });
        const msg2 = spring({ frame: Math.max(0, localF - 28), fps, config: { damping: 14, stiffness: 160 } });

        return (
          <svg width="1080" height="1920" viewBox="0 0 1080 1920">
            <defs>
              <linearGradient id="sky3" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#222B3B" />
                <stop offset="100%" stopColor="#344156" />
              </linearGradient>
            </defs>
            <rect width="1080" height="1320" fill="url(#sky3)" />
            <rect y="1260" width="1080" height="60" fill="#64748B" stroke="#161412" strokeWidth="4" />
            <rect y="1320" width="1080" height="600" fill="#2B303A" stroke="#161412" strokeWidth="4" />

            {/* Capital Case SoftwaRent Showroom */}
            <g transform="translate(240, 820)">
              <rect width="600" height="440" rx="14" fill="#D8CBB8" stroke="#161412" strokeWidth="6" />
              <rect x="60" y="130" width="480" height="270" rx="8" fill="#FDE68A" stroke="#161412" strokeWidth="5" />
              <VectorCar x={80} y={345} color="#EA580C" lit scale={1.3} />
              <VectorCar x={310} y={345} color="#16A34A" lit scale={1.3} />
              <CapitalCaseCharacter
                x={300}
                y={235}
                scale={1.25}
                outfit="suit"
                coatColor="#1E293B"
                tieColor="#F97316"
                hairColor="#2B211B"
                mood="happy"
                wave={0.85}
              />
              <rect x="140" y="-34" width="320" height="68" rx="10" fill="#F97316" stroke="#161412" strokeWidth="5" />
              <text x="300" y="12" textAnchor="middle" fill="#161412" fontSize="34" fontWeight="900">
                SOFTWARENT 24/7
              </text>
            </g>

            {/* Capital Case Paper-Style Notification Cards */}
            <g transform={`translate(540, 520) scale(${orbScale})`}>
              <g transform={`translate(-210, -45) scale(${msg1})`}>
                <rect x="-175" y="-52" width="350" height="104" rx="14" fill="#F8FAFC" stroke="#161412" strokeWidth="5" />
                <text x="0" y="-8" textAnchor="middle" fill="#15803D" fontSize="24" fontWeight="900">WHATSAPP NOTTURNO</text>
                <text x="0" y="28" textAnchor="middle" fill="#161412" fontSize="24" fontWeight="800">“Auto disponibile?” 🇩🇪</text>
              </g>
              <g transform={`translate(205, 65) scale(${msg2})`}>
                <rect x="-175" y="-52" width="350" height="104" rx="14" fill="#FEF3C7" stroke="#161412" strokeWidth="5" />
                <text x="0" y="-8" textAnchor="middle" fill="#C2410C" fontSize="24" fontWeight="900">RISPOSTA IN 4 SEC</text>
                <text x="0" y="28" textAnchor="middle" fill="#15803D" fontSize="26" fontWeight="900">GIÀ PAGATA ✓</text>
              </g>
            </g>
          </svg>
        );
      })()}

      {/* Real Voiceover + Clock Tick */}
      <Audio src={staticFile('softwarent_0214/vo_0214_v2.mp3')} volume={1.0} />
      <Sequence from={12} durationInFrames={45}>
        <Audio src={staticFile('softwarent_0214/sfx_clock_tick.mp3')} volume={0.55} />
      </Sequence>

      {/* Capital Case Clean Top-Left Timestamp Badge */}
      <div
        style={{
          position: 'absolute',
          top: safe.top,
          left: safe.left,
          padding: '10px 20px',
          borderRadius: 10,
          backgroundColor: '#F8FAFC',
          border: '3px solid #161412',
          color: '#161412',
          fontFamily: FONTS.mono,
          fontSize: 24,
          fontWeight: 900,
          letterSpacing: '0.04em',
        }}
      >
        02:14 • NOTTE
      </div>

      {/* Ricks Clips style Bold Centered Captions (no box, crisp stroke shadow) */}
      {activeChunk && (
        <div
          style={{
            position: 'absolute',
            bottom: safe.bottom + 110,
            left: 72,
            right: 72,
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'center',
            gap: '8px 14px',
            pointerEvents: 'none',
          }}
        >
          {activeChunk.words.map((w, idx) => {
            const active = currentSec >= w.start && currentSec <= w.end + 0.08;
            return (
              <span
                key={`${w.start}-${idx}`}
                style={{
                  fontFamily: FONTS.heading,
                  fontSize: 52,
                  fontWeight: 900,
                  color: active ? '#FFD166' : '#FFFFFF',
                  textShadow:
                    '0 4px 0 #000, -3px -3px 0 #000, 3px -3px 0 #000, -3px 3px 0 #000, 3px 3px 0 #000, 0 8px 20px rgba(0,0,0,0.85)',
                }}
              >
                {w.word}
              </span>
            );
          })}
        </div>
      )}
    </AbsoluteFill>
  );
};
