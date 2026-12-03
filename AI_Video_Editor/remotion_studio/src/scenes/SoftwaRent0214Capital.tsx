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
import { CapitalCaseCharacter, SoftwaRent0214ThreeTest, VectorCar } from './SoftwaRent0214ThreeTest';

export const SOFTWARENT_0214_CAPITAL_FRAMES = 2820; // 94s @ 30fps

const INK = '#161412';

/* ------------------------------------------------------------------ */
/* Shared Capital Case building blocks                                 */
/* ------------------------------------------------------------------ */

const usePop = (delay = 0): number => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  return spring({ frame: Math.max(0, f - delay), fps, config: { damping: 12, stiffness: 150 } });
};

const Bubble: React.FC<{
  x: number;
  y: number;
  w: number;
  h?: number;
  lines: string[];
  fill?: string;
  color?: string;
  tag?: string;
  tagColor?: string;
  scale?: number;
  fs?: number;
}> = ({ x, y, w, h = 100, lines, fill = '#F8FAFC', color = INK, tag, tagColor = '#2563EB', scale = 1, fs = 26 }) => (
  <g transform={`translate(${x + w / 2}, ${y + h / 2}) scale(${scale}) translate(${-w / 2}, ${-h / 2})`}>
    <rect width={w} height={h} rx="18" fill={fill} stroke={INK} strokeWidth="5" />
    {lines.map((l, i) => (
      <text
        key={i}
        x={w / 2}
        y={h / 2 + (i - (lines.length - 1) / 2) * fs * 1.25 + fs * 0.35}
        textAnchor="middle"
        fill={color}
        fontSize={fs}
        fontWeight={800}
      >
        {l}
      </text>
    ))}
    {tag && (
      <g transform="translate(16, -18)">
        <rect width="56" height="32" rx="8" fill={tagColor} stroke={INK} strokeWidth="3.5" />
        <text x="28" y="23" textAnchor="middle" fill="#FFFFFF" fontSize="19" fontWeight={900}>
          {tag}
        </text>
      </g>
    )}
  </g>
);

const Stamp: React.FC<{ x: number; y: number; text: string; color?: string; rot?: number; scale?: number; fs?: number; w?: number }> = ({
  x,
  y,
  text,
  color = '#DC2626',
  rot = -6,
  scale = 1,
  fs = 50,
  w = 600,
}) => (
  <g transform={`translate(${x}, ${y}) rotate(${rot}) scale(${scale})`}>
    <rect x={-w / 2} y={-fs * 0.85} width={w} height={fs * 1.7} rx="12" fill="#FFF7ED" stroke={color} strokeWidth="9" />
    <text x="0" y={fs * 0.36} textAnchor="middle" fill={color} fontSize={fs} fontWeight={900}>
      {text}
    </text>
  </g>
);

const Phone: React.FC<{ x: number; y: number; scale?: number; children?: React.ReactNode }> = ({
  x,
  y,
  scale = 1,
  children,
}) => (
  <g transform={`translate(${x}, ${y}) scale(${scale})`}>
    <rect width="300" height="560" rx="36" fill="#1B1F2A" stroke={INK} strokeWidth="6" />
    <rect x="14" y="40" width="272" height="490" rx="14" fill="#F1F5F9" />
    <rect x="110" y="14" width="80" height="10" rx="5" fill="#3B4252" />
    <g transform="translate(14, 40)">{children}</g>
  </g>
);

const Showroom: React.FC<{ x: number; y: number; scale?: number }> = ({ x, y, scale = 1 }) => (
  <g transform={`translate(${x}, ${y}) scale(${scale})`}>
    <rect width="600" height="440" rx="14" fill="#D8CBB8" stroke={INK} strokeWidth="6" />
    <rect x="60" y="130" width="480" height="270" rx="8" fill="#FDE68A" stroke={INK} strokeWidth="5" />
    <VectorCar x={80} y={345} color="#EA580C" lit scale={1.3} />
    <VectorCar x={310} y={345} color="#16A34A" lit scale={1.3} />
    <rect x="140" y="-34" width="320" height="68" rx="10" fill="#F97316" stroke={INK} strokeWidth="5" />
    <text x="300" y="12" textAnchor="middle" fill={INK} fontSize="34" fontWeight={900}>
      SOFTWARENT 24/7
    </text>
  </g>
);

const NightBG: React.FC<{ horizon?: number }> = ({ horizon = 1260 }) => (
  <>
    <defs>
      <linearGradient id="capNight" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#222B3B" />
        <stop offset="100%" stopColor="#344156" />
      </linearGradient>
    </defs>
    <rect width="1080" height={horizon} fill="url(#capNight)" />
    <circle cx="900" cy="330" r="48" fill="#FDE68A" stroke={INK} strokeWidth="4" />
    <rect y={horizon} width="1080" height="60" fill="#64748B" stroke={INK} strokeWidth="4" />
    <rect y={horizon + 60} width="1080" height={1920 - horizon - 60} fill="#2B303A" stroke={INK} strokeWidth="4" />
  </>
);

/** Bed + sleeping character (same drawing as the opening bedroom). */
const Sleeper: React.FC<{ coat?: string }> = ({ coat = '#D95326' }) => {
  const f = useCurrentFrame();
  const breath = Math.sin(f * 0.22) * 3;
  const z = (o: number) => ((f + o) * 2.1) % 70;
  return (
    <g>
      <rect x="0" y="0" width="38" height="480" rx="8" fill="#6B4C35" stroke={INK} strokeWidth="5" />
      <rect x="32" y="340" width="658" height="130" rx="10" fill="#6B4C35" stroke={INK} strokeWidth="5" />
      <rect x="46" y="210" width="180" height="110" rx="22" fill="#E5E7EB" stroke={INK} strokeWidth="4.5" />
      <g transform="translate(185, 255) rotate(-72)">
        <CapitalCaseCharacter x={0} y={0} scale={1.75} outfit="pajamas" coatColor={coat} sleeping nightcap />
      </g>
      <rect x="210" y={220 + breath} width="480" height="165" rx="24" fill="#C2410C" stroke={INK} strokeWidth="5" />
      <rect x="210" y={220 + breath} width="72" height="165" rx="10" fill="#FDBA74" stroke={INK} strokeWidth="4.5" />
      <text x="190" y={135 - z(0)} fill="#FDE68A" stroke={INK} strokeWidth="1.5" fontSize="48" fontWeight={900} opacity={1 - z(0) / 70}>Z</text>
      <text x="240" y={105 - z(22)} fill="#FDE68A" stroke={INK} strokeWidth="1.2" fontSize="38" fontWeight={800} opacity={1 - z(22) / 70}>z</text>
      <text x="280" y={80 - z(44)} fill="#FDE68A" stroke={INK} strokeWidth="1" fontSize="28" fontWeight={800} opacity={1 - z(44) / 70}>z</text>
    </g>
  );
};

const Bedroom: React.FC<{ buzz?: boolean; children?: React.ReactNode }> = ({ buzz = true, children }) => {
  const f = useCurrentFrame();
  const phoneBuzz = buzz ? Math.sin(f * 1.9) * 3 : 0;
  return (
    <svg width="1080" height="1920" viewBox="0 0 1080 1920">
      <defs>
        <linearGradient id="bedWall2" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#2A3346" />
          <stop offset="100%" stopColor="#1E2533" />
        </linearGradient>
      </defs>
      <rect width="1080" height="1440" fill="url(#bedWall2)" />
      <rect y="1020" width="1080" height="420" fill="#232A3A" stroke={INK} strokeWidth="4" />
      <rect y="1440" width="1080" height="480" fill="#5A4230" stroke={INK} strokeWidth="5" />
      <g transform="translate(110, 310)">
        <rect width="290" height="360" rx="10" fill="#172033" stroke={INK} strokeWidth="6" />
        <rect x="12" y="12" width="266" height="336" rx="4" fill="none" stroke="#4A5568" strokeWidth="8" />
        <circle cx="210" cy="95" r="40" fill="#FDE68A" />
        <circle cx="226" cy="86" r="34" fill="#172033" />
        <line x1="145" y1="12" x2="145" y2="348" stroke="#4A5568" strokeWidth="10" />
        <line x1="12" y1="180" x2="278" y2="180" stroke="#4A5568" strokeWidth="10" />
      </g>
      <g transform="translate(110, 880)">
        <Sleeper />
      </g>
      <g transform="translate(835, 1100)">
        <rect width="165" height="260" rx="10" fill="#6B4C35" stroke={INK} strokeWidth="5" />
        <rect x="20" y="24" width="125" height="60" rx="4" fill="#593E2B" stroke={INK} strokeWidth="3" />
        <g transform={`translate(${54 + phoneBuzz}, -38)`}>
          <rect width="62" height="40" rx="8" fill="#EF4444" stroke={INK} strokeWidth="4" />
        </g>
      </g>
      {children}
    </svg>
  );
};

/* ------------------------------------------------------------------ */
/* Scenes                                                              */
/* ------------------------------------------------------------------ */

/** 10.0 - 16.2s: "...prenotazioni già pagate" */
const PaidBookingsScene: React.FC = () => {
  const rows = [
    { t: 'Turista DE · Panda', p: '+450 €', tag: 'DE', c: '#DC2626' },
    { t: 'Coppia UK · Fiat 500', p: '+380 €', tag: 'UK', c: '#2563EB' },
    { t: 'Famiglia PL · SUV', p: '+620 €', tag: 'PL', c: '#16A34A' },
    { t: 'Turista FR · Jeep', p: '+510 €', tag: 'FR', c: '#7C3AED' },
  ];
  const head = usePop(0);
  const p0 = usePop(14);
  const p1 = usePop(44);
  const p2 = usePop(74);
  const p3 = usePop(104);
  const pops = [p0, p1, p2, p3];
  const kev = usePop(20);
  return (
    <svg width="1080" height="1920" viewBox="0 0 1080 1920">
      <NightBG horizon={1290} />
      <g transform={`translate(540, 380) scale(${head})`}>
        <rect x="-420" y="-52" width="840" height="104" rx="16" fill="#F97316" stroke={INK} strokeWidth="6" />
        <text x="0" y="14" textAnchor="middle" fill={INK} fontSize="46" fontWeight={900}>PRENOTAZIONI NOTTURNE</text>
      </g>
      {rows.map((r, i) => (
        <Bubble
          key={i}
          x={90}
          y={470 + i * 125}
          w={900}
          h={104}
          lines={[`${r.t}    ${r.p}   PAGATA ✓`]}
          fill="#F8FAFC"
          color={INK}
          tag={r.tag}
          tagColor={r.c}
          scale={pops[i]}
          fs={32}
        />
      ))}
      <CapitalCaseCharacter x={540} y={1130 + (1 - kev) * 30} scale={1.5} outfit="suit" coatColor="#1E293B" tieColor="#F97316" mood="happy" wave={0.9} />
    </svg>
  );
};

/** 16.2 - 21.0s: German tourist lands late and writes on WhatsApp */
const AirportScene: React.FC = () => {
  const f = useCurrentFrame();
  const bob = Math.abs(Math.sin(f * 0.3)) * -6;
  const planeX = interpolate(f, [0, 144], [-200, 1200]);
  const typing = f >= 36 && f < 60;
  const bub = usePop(60);
  const dots = Math.floor(f / 6) % 3;
  return (
    <svg width="1080" height="1920" viewBox="0 0 1080 1920">
      <NightBG horizon={1260} />
      {/* Plane */}
      <g transform={`translate(${planeX}, 470)`}>
        <ellipse cx="0" cy="0" rx="90" ry="22" fill="#F1F5F9" stroke={INK} strokeWidth="5" />
        <polygon points="-10,0 40,-60 62,-60 30,0" fill="#CBD5E1" stroke={INK} strokeWidth="4" />
        <polygon points="-70,-6 -92,-44 -72,-44 -40,-6" fill="#F97316" stroke={INK} strokeWidth="4" />
        <circle cx="50" cy="-4" r="5" fill="#334155" />
      </g>
      {/* Terminal */}
      <g transform="translate(40, 860)">
        <rect width="420" height="400" rx="8" fill="#475569" stroke={INK} strokeWidth="6" />
        <rect x="-10" y="-30" width="440" height="56" rx="8" fill="#F8FAFC" stroke={INK} strokeWidth="5" />
        <text x="210" y="10" textAnchor="middle" fill={INK} fontSize="30" fontWeight={900}>AEROPORTO · ARRIVI</text>
        {[0, 1, 2].map((i) => (
          <rect key={i} x={30 + i * 130} y="70" width="100" height="150" rx="6" fill="#FDE68A" stroke={INK} strokeWidth="4" />
        ))}
        <rect x="150" y="260" width="120" height="140" rx="6" fill="#1E2533" stroke={INK} strokeWidth="5" />
      </g>
      {/* Tourist with suitcase + backpack */}
      <g transform={`translate(0, ${bob})`}>
        <rect x="630" y="1130" width="90" height="110" rx="10" fill="#B91C1C" stroke={INK} strokeWidth="5" />
        <line x1="675" y1="1130" x2="675" y2="1100" stroke={INK} strokeWidth="7" />
        <CapitalCaseCharacter x={560} y={1105} scale={1.4} outfit="pajamas" coatColor="#3B6EA5" hairColor="#F2C94C" mood="calm" />
        <rect x="598" y="1128" width="44" height="74" rx="10" fill="#16A34A" stroke={INK} strokeWidth="4" transform="translate(-6,0)" />
        {/* Phone in hand */}
        <rect x="602" y="1160" width="34" height="56" rx="6" fill="#1B1F2A" stroke={INK} strokeWidth="4" />
      </g>
      {typing && (
        <g transform="translate(560, 780)">
          <rect x="-120" y="-40" width="240" height="80" rx="40" fill="#F8FAFC" stroke={INK} strokeWidth="5" />
          {[0, 1, 2].map((i) => (
            <circle key={i} cx={-40 + i * 40} cy={dots === i ? -4 : 2} r="12" fill="#64748B" stroke={INK} strokeWidth="3" />
          ))}
        </g>
      )}
      {f >= 60 && (
        <Bubble x={430} y={690} w={560} h={130} lines={['Hallo! Habt ihr morgen', 'ein Auto frei?']} fill="#DCFCE7" tag="DE" tagColor="#16A34A" scale={bub} fs={30} />
      )}
    </svg>
  );
};

/** 21.0 - 26.3s: phone buzzes on the nightstand, owner sleeps, nobody answers */
const UnreadScene: React.FC = () => {
  const bub = usePop(6);
  const stamp = usePop(109);
  return (
    <Bedroom>
      <Bubble x={500} y={700} w={500} h={130} lines={['WhatsApp: Hallo! Habt ihr', 'morgen ein Auto frei?']} fill="#DCFCE7" tag="DE" tagColor="#16A34A" scale={bub} fs={27} />
      {stamp > 0.01 && <Stamp x={540} y={620} text="NESSUNO RISPONDE" scale={stamp} fs={52} w={720} />}
    </Bedroom>
  );
};

/** 26.3 - 32.1s: 12 minutes later the tourist books at the rental on the parallel street */
const RivalScene: React.FC = () => {
  const f = useCurrentFrame();
  const n = Math.min(12, Math.floor((f / 90) * 12));
  const handAngle = interpolate(f, [0, 90], [0, 360], { extrapolateRight: 'clamp' });
  const x = interpolate(f, [10, 110], [300, 640], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const walking = f > 10 && f < 110;
  const bob = walking ? Math.abs(Math.sin(f * 0.5)) * -8 : 0;
  const booked = usePop(125);
  const keys = usePop(132);
  return (
    <svg width="1080" height="1920" viewBox="0 0 1080 1920">
      <NightBG horizon={1230} />
      {/* Owner's closed rental */}
      <g transform="translate(30, 900)">
        <rect width="360" height="330" rx="10" fill="#3B4252" stroke={INK} strokeWidth="6" />
        <rect x="-10" y="-26" width="380" height="52" rx="8" fill="#2E3440" stroke={INK} strokeWidth="5" />
        <text x="180" y="10" textAnchor="middle" fill="#F87171" fontSize="24" fontWeight={900}>IL TUO NOLEGGIO · CHIUSO</text>
        <rect x="40" y="90" width="280" height="220" rx="6" fill="#1E232D" stroke={INK} strokeWidth="4.5" />
      </g>
      {/* Rival rental on the parallel street */}
      <g transform="translate(660, 900)">
        <rect width="390" height="330" rx="10" fill="#D8CBB8" stroke={INK} strokeWidth="6" />
        <rect x="-10" y="-26" width="410" height="52" rx="8" fill="#F97316" stroke={INK} strokeWidth="5" />
        <text x="195" y="10" textAnchor="middle" fill={INK} fontSize="24" fontWeight={900}>NOLEGGIO VIA PARALLELA</text>
        <rect x="40" y="90" width="310" height="220" rx="6" fill="#FDE68A" stroke={INK} strokeWidth="4.5" />
        <VectorCar x={50} y={235} color="#EA580C" lit scale={0.95} />
        <VectorCar x={200} y={235} color="#16A34A" lit scale={0.95} />
      </g>
      {/* Clock +12 min */}
      <g transform="translate(200, 470)">
        <circle r="78" fill="#F8FAFC" stroke={INK} strokeWidth="7" />
        <line x1="0" y1="0" x2="0" y2="-56" stroke={INK} strokeWidth="7" strokeLinecap="round" transform={`rotate(${handAngle})`} />
        <line x1="0" y1="0" x2="0" y2="-34" stroke="#DC2626" strokeWidth="9" strokeLinecap="round" transform={`rotate(${handAngle / 12})`} />
        <circle r="9" fill={INK} />
      </g>
      <text x="320" y="505" fill="#F8FAFC" stroke={INK} strokeWidth="2" fontSize="90" fontWeight={900}>{`+${n} MIN`}</text>
      {/* Tourist */}
      <g transform={`translate(0, ${bob})`}>
        <CapitalCaseCharacter x={x} y={1095} scale={1.3} outfit="pajamas" coatColor="#3B6EA5" hairColor="#F2C94C" mood={f >= 125 ? 'happy' : 'calm'} />
      </g>
      <CapitalCaseCharacter x={930} y={1095} scale={1.3} outfit="suit" coatColor="#7F1D1D" tieColor="#FACC15" mood="happy" wave={f >= 125 ? 0.8 : 0} />
      {keys > 0.01 && (
        <g transform={`translate(790, 1010) scale(${keys})`}>
          <circle r="16" fill="#FACC15" stroke={INK} strokeWidth="5" />
          <rect x="12" y="-5" width="40" height="10" rx="3" fill="#FACC15" stroke={INK} strokeWidth="4" />
        </g>
      )}
      {booked > 0.01 && <Stamp x={540} y={700} text="PRENOTA LÌ ✓" color="#16A34A" scale={booked} fs={60} w={620} rot={-5} />}
    </svg>
  );
};

/** 32.1 - 45.9s: next morning, owner buried by chats in three languages */
const ChatFloodScene: React.FC = () => {
  const cf = useCurrentFrame();
  const lost = usePop(8);
  const msgs = [
    { x: 40, y: 340, w: 440, lines: ['Hi! Is the car available?'], tag: 'EN', c: '#2563EB' },
    { x: 580, y: 400, w: 460, lines: ['Czy auto jest wolne?'], tag: 'PL', c: '#DC2626' },
    { x: 40, y: 480, w: 460, lines: ['Guten Morgen! Preis, 3 Tage?'], tag: 'DE', c: '#16A34A' },
    { x: 580, y: 560, w: 460, lines: ['Do you have an automatic?'], tag: 'EN', c: '#2563EB' },
    { x: 40, y: 620, w: 440, lines: ['Ile kosztuje kaucja?'], tag: 'PL', c: '#DC2626' },
    { x: 580, y: 720, w: 460, lines: ['Wo ist der Schlüssel?'], tag: 'DE', c: '#16A34A' },
    { x: 40, y: 760, w: 440, lines: ['Can I pay by card?'], tag: 'EN', c: '#2563EB' },
    { x: 340, y: 860, w: 400, lines: ['Czy jest ubezpieczenie?'], tag: 'PL', c: '#DC2626' },
  ];
  const p0 = usePop(165), p1 = usePop(180), p2 = usePop(195), p3 = usePop(210);
  const p4 = usePop(225), p5 = usePop(240), p6 = usePop(255), p7 = usePop(270);
  const pops = [p0, p1, p2, p3, p4, p5, p6, p7];
  const badge = usePop(290);
  return (
    <svg width="1080" height="1920" viewBox="0 0 1080 1920">
      <rect width="1080" height="1300" fill="#CDBFA0" />
      <rect y="900" width="1080" height="400" fill="#B5A582" stroke={INK} strokeWidth="4" />
      <rect y="1300" width="1080" height="620" fill="#5A4230" stroke={INK} strokeWidth="5" />
      {/* Window with morning sun */}
      <g transform="translate(60, 290)">
        <rect width="200" height="260" rx="8" fill="#BAE6FD" stroke={INK} strokeWidth="6" />
        <circle cx="140" cy="70" r="34" fill="#FDE047" stroke={INK} strokeWidth="4" />
        <line x1="100" y1="0" x2="100" y2="260" stroke={INK} strokeWidth="6" />
        <line x1="0" y1="130" x2="200" y2="130" stroke={INK} strokeWidth="6" />
      </g>
      {msgs.map((m, i) => (
        <Bubble key={i} x={m.x} y={m.y} w={m.w} h={84} lines={m.lines} tag={m.tag} tagColor={m.c} scale={pops[i]} fs={27} />
      ))}
      {/* Owner behind the desk */}
      <CapitalCaseCharacter x={540} y={1040} scale={1.7} outfit="suit" coatColor="#2D3340" tieColor="#EF4444" hairColor="#4B5563" mood="sad" />
      <rect x="180" y="1130" width="720" height="60" rx="8" fill="#8B6B4A" stroke={INK} strokeWidth="5" />
      <rect x="210" y="1190" width="660" height="150" rx="6" fill="#6B4C35" stroke={INK} strokeWidth="5" />
      <rect x="240" y="1000" width="170" height="125" rx="8" fill="#1B1F2A" stroke={INK} strokeWidth="5" />
      <rect x="252" y="1012" width="146" height="94" rx="4" fill="#7DD3FC" />
      <rect x="690" y="1090" width="100" height="40" rx="8" fill="#EF4444" stroke={INK} strokeWidth="4" />
      <g transform={`translate(800, 1075) scale(${badge})`}>
        <circle r="38" fill="#DC2626" stroke={INK} strokeWidth="5" />
        <text y="11" textAnchor="middle" fill="#FFFFFF" fontSize="30" fontWeight={900}>99+</text>
      </g>
      {lost > 0.01 && cf < 150 && (
        <g transform={`translate(540, 330) scale(${lost})`}>
          <rect x="-250" y="-48" width="500" height="96" rx="14" fill="#FEE2E2" stroke={INK} strokeWidth="5" />
          <text x="0" y="14" textAnchor="middle" fill="#DC2626" fontSize="46" fontWeight={900}>PRENOTAZIONE PERSA -450 €</text>
        </g>
      )}
    </svg>
  );
};

/** 45.9 - 60.9s: Kevin's automation reads the fleet, answers in 4 s and locks the car */
const AutomationScene: React.FC = () => {
  const f = useCurrentFrame();
  const spark = usePop(0);
  const fleet = usePop(10);
  const askB = usePop(150);
  const replyB = usePop(190);
  const timer = usePop(180);
  const deposit = usePop(340);
  const secs = Math.min(4, Math.max(0, (f - 180) / 30));
  const scan = interpolate(f, [30, 130], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const locked = f >= 360;
  const rows = [
    { n: 'Fiat Panda', s: locked ? 'BLOCCATA 🔒' : 'LIBERA ✓', c: locked ? '#DC2626' : '#16A34A', car: '#EA580C' },
    { n: 'Jeep Renegade', s: 'LIBERA ✓', c: '#16A34A', car: '#16A34A' },
    { n: 'Fiat 500', s: 'NOLEGGIATA', c: '#64748B', car: '#2563EB' },
  ];
  return (
    <svg width="1080" height="1920" viewBox="0 0 1080 1920">
      <defs>
        <linearGradient id="autoBg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#222B3B" />
          <stop offset="100%" stopColor="#344156" />
        </linearGradient>
      </defs>
      <rect width="1080" height="1920" fill="url(#autoBg)" />
      {/* Spark mascot */}
      <g transform={`translate(880, 360) scale(${spark})`}>
        <circle r={78 + Math.sin(f * 0.2) * 4} fill="#FDE047" stroke={INK} strokeWidth="7" />
        <polygon points="8,-52 -34,6 -4,6 -14,52 34,-10 4,-10" fill="#F97316" stroke={INK} strokeWidth="5" strokeLinejoin="round" />
        <text y="122" textAnchor="middle" fill="#F8FAFC" stroke={INK} strokeWidth="2" fontSize="28" fontWeight={900}>LA SCINTILLA</text>
      </g>
      {/* Chat: tourist asks, automation replies */}
      {askB > 0.01 && <Bubble x={50} y={330} w={540} h={96} lines={['Hallo! Ein Auto für morgen?']} tag="DE" tagColor="#16A34A" scale={askB} fs={29} />}
      {replyB > 0.01 && <Bubble x={150} y={480} w={620} h={110} lines={['Hallo! Ja, ein Panda ist frei ✓', 'Soll ich ihn reservieren?']} fill="#FDE68A" tag="DE" tagColor="#F97316" scale={replyB} fs={27} />}
      {timer > 0.01 && (
        <g transform={`translate(790, 540) scale(${timer})`}>
          <rect x="-150" y="-40" width="300" height="80" rx="40" fill="#F8FAFC" stroke={INK} strokeWidth="5" />
          <text x="0" y="12" textAnchor="middle" fill="#16A34A" fontSize="34" fontWeight={900}>{`⏱ ${secs.toFixed(1)} SEC`}</text>
        </g>
      )}
      {/* Fleet panel */}
      <g transform={`translate(540, 860) scale(${fleet}) translate(-450, -140)`}>
        <rect width="900" height="470" rx="20" fill="#F8FAFC" stroke={INK} strokeWidth="6" />
        <rect width="900" height="84" rx="20" fill="#F97316" stroke={INK} strokeWidth="6" />
        <text x="450" y="56" textAnchor="middle" fill={INK} fontSize="38" fontWeight={900}>FLOTTA REALE · LETTA IN LIVE</text>
        {rows.map((r, i) => (
          <g key={i} transform={`translate(30, ${112 + i * 116})`}>
            <rect width="840" height="96" rx="12" fill="#E2E8F0" stroke={INK} strokeWidth="4" />
            <VectorCar x={16} y={18} color={r.car} scale={0.5} />
            <text x="130" y="60" fill={INK} fontSize="34" fontWeight={900}>{r.n}</text>
            <rect x="540" y="18" width="280" height="60" rx="14" fill={r.c} stroke={INK} strokeWidth="4" />
            <text x="680" y="58" textAnchor="middle" fill="#FFFFFF" fontSize="30" fontWeight={900}>{r.s}</text>
          </g>
        ))}
        <rect x="0" y="84" width="900" height="6" fill="#16A34A" opacity="0.8" transform={`translate(0, ${scan * 380})`} />
      </g>
      {deposit > 0.01 && <Stamp x={540} y={1260} text="ACCONTO INCASSATO +150 €" color="#16A34A" scale={deposit} fs={44} w={820} rot={-3} />}
      {/* Kevin sleeping */}
      <g transform="translate(70, 1560) scale(0.6)">
        <Sleeper coat="#2563EB" />
      </g>
      <text x="520" y="1690" fill="#F8FAFC" stroke={INK} strokeWidth="2" fontSize="40" fontWeight={900}>KEVIN DORME 😴</text>
    </svg>
  );
};

/** 60.9 - 69.7s: not a cold chatbot, not a rigid management system */
const NotThisScene: React.FC = () => {
  const c1 = usePop(0);
  const c2 = usePop(50);
  const x1 = interpolate(useCurrentFrame(), [40, 56], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const x2 = interpolate(useCurrentFrame(), [110, 126], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const good = usePop(170);
  const kev = usePop(176);
  const Cross: React.FC<{ p: number }> = ({ p }) => (
    <g stroke="#DC2626" strokeWidth="22" strokeLinecap="round">
      <line x1="40" y1="40" x2={40 + 360 * p} y2={40 + 330 * p} />
      <line x1="400" y1="40" x2={400 - 360 * p} y2={40 + 330 * p} />
    </g>
  );
  return (
    <svg width="1080" height="1920" viewBox="0 0 1080 1920">
      <rect width="1080" height="1920" fill="#CDBFA0" />
      <rect y="1380" width="1080" height="540" fill="#5A4230" stroke={INK} strokeWidth="5" />
      {/* Cold chatbot */}
      <g transform={`translate(60, 330) scale(${c1})`}>
        <rect width="440" height="420" rx="18" fill="#BFDBFE" stroke={INK} strokeWidth="6" />
        <line x1="220" y1="40" x2="220" y2="80" stroke={INK} strokeWidth="7" />
        <circle cx="220" cy="36" r="12" fill="#EF4444" stroke={INK} strokeWidth="4" />
        <rect x="110" y="80" width="220" height="170" rx="22" fill="#94A3B8" stroke={INK} strokeWidth="6" />
        <circle cx="168" cy="150" r="22" fill="#38BDF8" stroke={INK} strokeWidth="4" />
        <circle cx="272" cy="150" r="22" fill="#38BDF8" stroke={INK} strokeWidth="4" />
        <rect x="160" y="205" width="120" height="14" rx="4" fill={INK} />
        <text x="220" y="320" textAnchor="middle" fill={INK} fontSize="33" fontWeight={900}>CHATBOT FREDDO</text>
        <text x="220" y="362" textAnchor="middle" fill="#475569" fontSize="26" fontWeight={800}>fa scappare i clienti</text>
        <Cross p={x1} />
      </g>
      {/* Rigid management software */}
      <g transform={`translate(580, 330) scale(${c2})`}>
        <rect width="440" height="420" rx="18" fill="#FDE68A" stroke={INK} strokeWidth="6" />
        <rect x="50" y="50" width="340" height="210" rx="6" fill="#F8FAFC" stroke={INK} strokeWidth="5" />
        {[0, 1, 2, 3].map((i) => (
          <line key={`h${i}`} x1="50" y1={50 + i * 52.5} x2="390" y2={50 + i * 52.5} stroke={INK} strokeWidth="3" />
        ))}
        {[0, 1, 2, 3].map((i) => (
          <line key={`v${i}`} x1={50 + i * 85} y1="50" x2={50 + i * 85} y2="260" stroke={INK} strokeWidth="3" />
        ))}
        <text x="220" y="320" textAnchor="middle" fill={INK} fontSize="33" fontWeight={900}>GESTIONALE RIGIDO</text>
        <text x="220" y="362" textAnchor="middle" fill="#7C5E10" fontSize="26" fontWeight={800}>cambi come lavori</text>
        <Cross p={x2} />
      </g>
      {good > 0.01 && (
        <g transform={`translate(540, 940) scale(${good})`}>
          <rect x="-450" y="-70" width="900" height="140" rx="18" fill="#DCFCE7" stroke={INK} strokeWidth="6" />
          <text x="0" y="-8" textAnchor="middle" fill="#15803D" fontSize="44" fontWeight={900}>AUTOMAZIONE SU MISURA ✓</text>
          <text x="0" y="40" textAnchor="middle" fill={INK} fontSize="30" fontWeight={800}>si adatta a come lavori tu</text>
        </g>
      )}
      <CapitalCaseCharacter x={540} y={1130 + (1 - kev) * 40} scale={1.4} outfit="suit" coatColor="#1E293B" tieColor="#16A34A" mood="happy" wave={0.9} />
    </svg>
  );
};

/** 69.7 - 77.0s: 8:00, Kevin opens his phone: contract, documents and deposit are ready */
const MorningScene: React.FC = () => {
  const r0 = usePop(20), r1 = usePop(70), r2 = usePop(120);
  const ph = usePop(0);
  const rows = [
    { t: 'CONTRATTO', s: 'FIRMATO ✓', p: r0 },
    { t: 'DOCUMENTI', s: 'CARICATI ✓', p: r1 },
    { t: 'ACCONTO', s: '+150 € ✓', p: r2 },
  ];
  return (
    <svg width="1080" height="1920" viewBox="0 0 1080 1920">
      <rect width="1080" height="1380" fill="#E7D9BE" />
      <rect y="1000" width="1080" height="380" fill="#D6C5A0" stroke={INK} strokeWidth="4" />
      <rect y="1380" width="1080" height="540" fill="#8A6A4A" stroke={INK} strokeWidth="5" />
      <g transform="translate(60, 330)">
        <rect width="230" height="300" rx="8" fill="#BAE6FD" stroke={INK} strokeWidth="6" />
        <circle cx="160" cy="80" r="40" fill="#FDE047" stroke={INK} strokeWidth="4" />
        <line x1="115" y1="0" x2="115" y2="300" stroke={INK} strokeWidth="6" />
        <line x1="0" y1="150" x2="230" y2="150" stroke={INK} strokeWidth="6" />
      </g>
      <CapitalCaseCharacter x={290} y={1010} scale={1.75} outfit="suit" coatColor="#1E293B" tieColor="#16A34A" mood="happy" wave={0.75} />
      <g transform={`translate(600, 340) scale(${ph})`}>
        <Phone x={0} y={0} scale={1.3}>
          <rect x="0" y="0" width="272" height="56" fill="#16A34A" />
          <text x="136" y="38" textAnchor="middle" fill="#FFFFFF" fontSize="26" fontWeight={900}>08:00 · PRONTO</text>
          {rows.map((r, i) => (
            <g key={i} transform={`translate(136, ${130 + i * 130}) scale(${r.p})`}>
              <rect x="-124" y="-52" width="248" height="104" rx="14" fill="#DCFCE7" stroke={INK} strokeWidth="4.5" />
              <text x="0" y="-8" textAnchor="middle" fill={INK} fontSize="26" fontWeight={900}>{r.t}</text>
              <text x="0" y="30" textAnchor="middle" fill="#15803D" fontSize="28" fontWeight={900}>{r.s}</text>
            </g>
          ))}
        </Phone>
      </g>
    </svg>
  );
};

/** 77.0 - 81.6s: he touched nothing and slept all night */
const SleptScene: React.FC = () => {
  const t0 = usePop(8), t1 = usePop(36), t2 = usePop(64);
  return (
    <Bedroom buzz>
      <Bubble x={600} y={820} w={420} h={70} lines={['✓ CONTRATTO FIRMATO']} fill="#DCFCE7" scale={t0} fs={25} />
      <Bubble x={600} y={730} w={420} h={70} lines={['✓ DOCUMENTI CARICATI']} fill="#DCFCE7" scale={t1} fs={25} />
      <Bubble x={600} y={640} w={420} h={70} lines={['✓ ACCONTO INCASSATO']} fill="#DCFCE7" scale={t2} fs={25} />
    </Bedroom>
  );
};

/** 81.6 - 93.7s: call to action */
const CtaScene: React.FC = () => {
  const f = useCurrentFrame();
  const box = usePop(0);
  const badge = usePop(110);
  const line = usePop(170);
  const full = 'Voglio la consulenza gratuita!';
  const shown = full.slice(0, Math.max(0, Math.floor((f - 20) / 2.2)));
  const cursor = Math.floor(f / 12) % 2 === 0 ? '|' : '';
  const wave = Math.abs(Math.sin(f * 0.15));
  return (
    <svg width="1080" height="1920" viewBox="0 0 1080 1920">
      <defs>
        <linearGradient id="ctaSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#7DD3FC" />
          <stop offset="100%" stopColor="#BAE6FD" />
        </linearGradient>
      </defs>
      <rect width="1080" height="1290" fill="url(#ctaSky)" />
      <rect y="1290" width="1080" height="60" fill="#94A3B8" stroke={INK} strokeWidth="4" />
      <rect y="1350" width="1080" height="570" fill="#64748B" stroke={INK} strokeWidth="4" />
      {/* Comment box */}
      <g transform={`translate(540, 420) scale(${box})`}>
        <rect x="-450" y="-90" width="900" height="180" rx="22" fill="#F8FAFC" stroke={INK} strokeWidth="6" />
        <circle cx="-370" cy="0" r="42" fill="#F97316" stroke={INK} strokeWidth="5" />
        <text x="-370" y="14" textAnchor="middle" fill={INK} fontSize="42" fontWeight={900}>?</text>
        <text x="-300" y="-6" fill="#64748B" fontSize="24" fontWeight={800}>Scrivi nei commenti</text>
        <text x="-300" y="38" fill={INK} fontSize="35" fontWeight={900}>{shown + cursor}</text>
        <circle cx="390" cy="0" r="40" fill="#16A34A" stroke={INK} strokeWidth="5" />
        <polygon points="372,-18 412,0 372,18 380,0" fill="#FFFFFF" />
      </g>
      {badge > 0.01 && (
        <g transform={`translate(540, 650) scale(${badge})`}>
          <rect x="-430" y="-70" width="860" height="140" rx="20" fill="#F97316" stroke={INK} strokeWidth="7" />
          <text x="0" y="-6" textAnchor="middle" fill={INK} fontSize="48" fontWeight={900}>CONSULENZA GRATUITA</text>
          <text x="0" y="46" textAnchor="middle" fill="#FFF7ED" stroke={INK} strokeWidth="1.5" fontSize="40" fontWeight={900}>20 MINUTI</text>
        </g>
      )}
      {line > 0.01 && (
        <g transform={`translate(540, 820) scale(${line})`}>
          <rect x="-400" y="-42" width="800" height="84" rx="14" fill="#F8FAFC" stroke={INK} strokeWidth="5" />
          <text x="0" y="11" textAnchor="middle" fill={INK} fontSize="33" fontWeight={900}>VENIAMO NOI NEL TUO AUTONOLEGGIO</text>
        </g>
      )}
      <Showroom x={300} y={930} scale={0.8} />
      <CapitalCaseCharacter x={150} y={1180} scale={1.35} outfit="suit" coatColor="#1E293B" tieColor="#F97316" mood="happy" wave={wave} />
      <CapitalCaseCharacter x={930} y={1180} scale={1.35} outfit="suit" coatColor="#2D3340" tieColor="#16A34A" hairColor="#4B5563" mood="happy" wave={1 - wave} />
    </svg>
  );
};

/* ------------------------------------------------------------------ */
/* Composition                                                         */
/* ------------------------------------------------------------------ */

type SceneDef = { from: number; dur: number; node: React.ReactNode; badge?: string };

const SCENES: SceneDef[] = [
  { from: 300, dur: 186, node: <PaidBookingsScene />, badge: '02:14 • NOTTE' },
  { from: 486, dur: 144, node: <AirportScene />, badge: '01:58 • AEROPORTO' },
  { from: 630, dur: 159, node: <UnreadScene />, badge: '02:14 • NOTTE' },
  { from: 789, dur: 174, node: <RivalScene />, badge: '02:26 • NOTTE' },
  { from: 963, dur: 414, node: <ChatFloodScene />, badge: '08:00 • IL GIORNO DOPO' },
  { from: 1377, dur: 450, node: <AutomationScene />, badge: '02:14 • KEVIN' },
  { from: 1827, dur: 264, node: <NotThisScene /> },
  { from: 2091, dur: 219, node: <MorningScene />, badge: '08:00 • KEVIN' },
  { from: 2310, dur: 138, node: <SleptScene />, badge: 'NOTTE • KEVIN DORME' },
  { from: 2448, dur: 372, node: <CtaScene /> },
];

export const SoftwaRent0214Capital: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sec = frame / fps;
  const safe = SAFE_ZONES.vertical9x16;

  const words = SOFTWARENT_0214_WORDS.filter((w) => w.start >= 10.0);
  const chunks: { words: typeof words; start: number; end: number }[] = [];
  for (let i = 0; i < words.length; i += 3) {
    const slice = words.slice(i, i + 3);
    chunks.push({ words: slice, start: slice[0].start, end: slice[slice.length - 1].end });
  }
  const active = sec >= 10 ? chunks.find((c) => sec >= c.start - 0.04 && sec <= c.end + 0.12) : undefined;
  const current = SCENES.find((s) => frame >= s.from && frame < s.from + s.dur);

  return (
    <AbsoluteFill style={{ backgroundColor: '#1E2533', fontFamily: FONTS.heading }}>
      {/* First 10 seconds: approved opening */}
      <Sequence from={0} durationInFrames={300}>
        <SoftwaRent0214ThreeTest />
      </Sequence>

      {SCENES.map((s, i) => (
        <Sequence key={i} from={s.from} durationInFrames={s.dur}>
          <AbsoluteFill>{s.node}</AbsoluteFill>
        </Sequence>
      ))}

      {/* Voiceover continues after the opening sequence (which carries its own audio) */}
      <Sequence from={300}>
        <Audio src={staticFile('softwarent_0214/vo_0214_v2.mp3')} startFrom={300} volume={1.0} />
      </Sequence>

      {current?.badge && (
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
          {current.badge}
        </div>
      )}

      {active && (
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
          {active.words.map((w, idx) => {
            const on = sec >= w.start && sec <= w.end + 0.08;
            return (
              <span
                key={`${w.start}-${idx}`}
                style={{
                  fontFamily: FONTS.heading,
                  fontSize: 52,
                  fontWeight: 900,
                  color: on ? '#FFD166' : '#FFFFFF',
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
