import React from 'react';
import {
  CalendarCheck2,
  Car,
  CheckCircle2,
  Clock,
  Globe,
  Luggage,
  Mail,
  MessageCircle,
  Moon,
  PenLine,
  ScanLine,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  Users,
  ArrowRight,
} from 'lucide-react';
import {
  AbsoluteFill,
  Img,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { SPRING_PRESETS } from '../constants';

export type SoftwaRentBeatId =
  | 'patente'
  | 'notte_autonoleggio'
  | 'disponibilita'
  | 'scrivere_carta'
  | 'consulenza_piano'
  | 'notte'
  | 'libero'
  | 'onda_ai'
  | 'supporto_360'
  | 'consulenza'
  | 'garanzia';

export interface SoftwaRentGridSceneProps {
  beat: SoftwaRentBeatId;
}

const ACCENT = '#FF5A1F';
const IVORY = '#F5F4EF';
const MUTED = 'rgba(245, 244, 239, 0.68)';
const GREEN = '#22C55E';

/**
 * Animated dark square-grid background ("sfondo a quadrati")
 * with subtle moving orange radial glow and crisp 64px grid lines.
 */
const SquareGridBackdrop: React.FC = () => {
  const frame = useCurrentFrame();
  const driftX = (frame * 0.45) % 64;
  const driftY = (frame * 0.25) % 64;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#0B0A07',
        overflow: 'hidden',
      }}
    >
      {/* Square grid pattern */}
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
      {/* Subtle secondary finer grid */}
      <div
        style={{
          position: 'absolute',
          inset: -64,
          backgroundImage: `
            linear-gradient(to right, rgba(245, 244, 239, 0.04) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(245, 244, 239, 0.04) 1px, transparent 1px)
          `,
          backgroundSize: '16px 16px',
          transform: `translate(${driftX}px, ${driftY}px)`,
        }}
      />
      {/* Warm center vignette / glow */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'radial-gradient(circle at 50% 42%, rgba(255, 90, 31, 0.18) 0%, rgba(11, 10, 7, 0.72) 55%, rgba(11, 10, 7, 0.96) 100%)',
        }}
      />
    </AbsoluteFill>
  );
};

const CardShell: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const enter = spring({ frame, fps, config: SPRING_PRESETS.snappy });
  const exit = spring({
    frame: Math.max(0, frame - Math.max(0, durationInFrames - 10)),
    fps,
    config: SPRING_PRESETS.snappy,
  });
  const scale = interpolate(enter, [0, 1], [0.92, 1]) * (1 - exit * 0.06);
  const opacity = enter * (1 - exit);

  return (
    <div
      style={{
        width: '86%',
        maxWidth: 860,
        borderRadius: 34,
        backgroundColor: 'rgba(20, 19, 13, 0.92)',
        border: '1.5px solid rgba(255, 90, 31, 0.35)',
        boxShadow: '0 32px 90px rgba(0, 0, 0, 0.75), 0 0 60px rgba(255, 90, 31, 0.14)',
        padding: '48px 44px',
        display: 'flex',
        flexDirection: 'column',
        gap: 28,
        transform: `scale(${scale})`,
        opacity,
      }}
    >
      {children}
    </div>
  );
};

export const SoftwaRentGridScene: React.FC<SoftwaRentGridSceneProps> = ({ beat }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const p1 = spring({ frame: Math.max(0, frame - 8), fps, config: SPRING_PRESETS.snappy });
  const p2 = spring({ frame: Math.max(0, frame - 26), fps, config: SPRING_PRESETS.snappy });
  const p3 = spring({ frame: Math.max(0, frame - 48), fps, config: SPRING_PRESETS.snappy });

  return (
    <AbsoluteFill
      style={{
        justifyContent: 'center',
        alignItems: 'center',
        fontFamily: 'Inter, system-ui, sans-serif',
      }}
    >
      <SquareGridBackdrop />

      <div
        style={{
          position: 'relative',
          zIndex: 2,
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 32,
          paddingBottom: 120,
        }}
      >
        {/* 0b. Ore 02:14 di notte: zoom dall'alto verso casa sua con il noleggiatore col cappuccio che dorme */}
        {beat === 'notte_autonoleggio' && (() => {
          const t = frame / fps;
          const zoom = interpolate(t, [0, 2.55], [1.0, 2.05], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          });
          const roofOpacity = interpolate(t, [0.55, 1.25], [1, 0], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          });
          const pulse = 0.55 + 0.45 * Math.sin(frame * 0.38);
          const breathY = Math.sin(frame * 0.14) * 2.5;
          const z1Y = (frame * 0.8) % 36;
          const z2Y = ((frame + 16) * 0.8) % 36;
          const z3Y = ((frame + 32) * 0.8) % 36;

          return (
            <CardShell>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                  <div
                    style={{
                      width: 56,
                      height: 56,
                      borderRadius: 16,
                      backgroundColor: 'rgba(255, 90, 31, 0.16)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <Moon size={30} color="#FFD166" />
                  </div>
                  <div>
                    <div style={{ fontSize: 18, color: MUTED, fontWeight: 700 }}>NOTTE • A CASA SUA</div>
                    <div style={{ fontSize: 34, color: IVORY, fontWeight: 900 }}>Ore 02:14</div>
                  </div>
                </div>
                <span
                  style={{
                    padding: '8px 16px',
                    borderRadius: 999,
                    backgroundColor: 'rgba(239, 68, 68, 0.20)',
                    border: '1px solid rgba(239, 68, 68, 0.55)',
                    color: '#FF7B7B',
                    fontSize: 18,
                    fontWeight: 800,
                    opacity: pulse,
                  }}
                >
                  CLIENTE PERSO ❌
                </span>
              </div>

              {/* Aerial top-down -> zooms into bedroom where the owner with nightcap sleeps peacefully */}
              <div
                style={{
                  position: 'relative',
                  width: '100%',
                  height: 440,
                  borderRadius: 22,
                  overflow: 'hidden',
                  backgroundColor: '#0D0C08',
                  border: '1px solid rgba(255, 90, 31, 0.3)',
                }}
              >
                <svg
                  width="100%"
                  height="100%"
                  viewBox="0 0 760 440"
                  style={{
                    transform: `scale(${zoom})`,
                    transformOrigin: '50% 48%',
                  }}
                >
                  {/* Night ground & stars */}
                  <rect x="0" y="0" width="760" height="440" fill="#100F0A" />
                  <circle cx="80" cy="60" r="2.5" fill="#FFD166" opacity="0.7" />
                  <circle cx="670" cy="75" r="2" fill="#FFD166" opacity="0.6" />
                  <circle cx="130" cy="360" r="2" fill={IVORY} opacity="0.5" />
                  <circle cx="640" cy="340" r="2.5" fill={IVORY} opacity="0.6" />

                  {/* Bedroom interior */}
                  <g transform="translate(185, 85)">
                    <rect x="0" y="0" width="390" height="260" rx="18" fill="#1B1812" stroke={ACCENT} strokeWidth="3" />

                    {/* Bed frame & pillow */}
                    <rect x="65" y="72" width="230" height="145" rx="16" fill="#2A241A" stroke="rgba(245,244,239,0.22)" strokeWidth="2" />
                    <rect x="78" y="88" width="66" height="112" rx="12" fill={IVORY} opacity="0.92" />

                    {/* Blanket (breathing gently) */}
                    <rect
                      x="130"
                      y={84 + breathY * 0.4}
                      width="155"
                      height="120"
                      rx="14"
                      fill="#E04E18"
                      stroke="#FFA84C"
                      strokeWidth="2"
                    />

                    {/* Noleggiatore sleeping peacefully with nightcap (cappuccio) */}
                    <g transform={`translate(0, ${breathY * 0.3})`}>
                      {/* Head */}
                      <circle cx="114" cy="144" r="25" fill="#F5D0B5" />
                      {/* Closed peaceful eyes + gentle smile */}
                      <path d="M104 139 Q109 144 114 139" stroke="#2A1D15" strokeWidth="2.5" strokeLinecap="round" fill="none" />
                      <path d="M118 139 Q123 144 128 139" stroke="#2A1D15" strokeWidth="2.5" strokeLinecap="round" fill="none" />
                      <path d="M110 153 Q116 157 122 153" stroke="#2A1D15" strokeWidth="2.5" strokeLinecap="round" fill="none" />
                      {/* Nightcap (cappuccio) */}
                      <path d="M90 135 C90 105, 134 102, 138 130 L76 116 Z" fill={ACCENT} stroke={IVORY} strokeWidth="2" />
                      <circle cx="74" cy="116" r="7" fill={IVORY} />
                    </g>

                    {/* Floating Z z z */}
                    <text x="148" y={102 - z1Y} fill="#FFD166" fontSize="18" fontWeight="900" opacity={1 - z1Y / 36}>
                      Z
                    </text>
                    <text x="168" y={92 - z2Y} fill="#FFD166" fontSize="15" fontWeight="800" opacity={1 - z2Y / 36}>
                      z
                    </text>
                    <text x="184" y={84 - z3Y} fill="#FFD166" fontSize="12" fontWeight="800" opacity={1 - z3Y / 36}>
                      z
                    </text>

                    {/* Nightstand with phone buzzing red (missed booking!) */}
                    <rect x="308" y="150" width="54" height="58" rx="10" fill="#252118" stroke="rgba(245,244,239,0.2)" strokeWidth="1.5" />
                    <rect x="322" y="162" width="26" height="36" rx="5" fill="#0B0A07" stroke="#EF4444" strokeWidth="2" />
                    <circle cx="335" cy="180" r="6" fill="#EF4444" opacity={pulse} />
                    <text x="335" y="140" textAnchor="middle" fill="#FF8A8A" fontSize="12" fontWeight="900" opacity={pulse}>
                      02:14 • PERSA!
                    </text>
                  </g>

                  {/* Roof (top-down, fades out as camera zooms in) */}
                  <g transform="translate(175, 75)" opacity={roofOpacity}>
                    <rect x="0" y="0" width="410" height="280" rx="20" fill="#221E15" stroke={ACCENT} strokeWidth="3.5" />
                    <line x1="205" y1="0" x2="205" y2="280" stroke="rgba(255,90,31,0.25)" strokeWidth="2" />
                    <rect x="95" y="112" width="220" height="56" rx="12" fill={ACCENT} />
                    <text
                      x="205"
                      y="148"
                      textAnchor="middle"
                      fill="#100F09"
                      fontSize="21"
                      fontWeight="900"
                      fontFamily="Inter, sans-serif"
                    >
                      CASA • 02:14
                    </text>
                  </g>
                </svg>
              </div>
            </CardShell>
          );
        })()}

        {/* 1a. Immagina non dover più ogni singolo giorno... -> Tutto l'anno cerchiato -> Controllo Disponibilità */}
        {beat === 'disponibilita' && (() => {
          const t = frame / fps;
          const MONTHS_FULL = [
            'Gennaio', 'Febbraio', 'Marzo', 'Aprile', 'Maggio', 'Giugno',
            'Luglio', 'Agosto', 'Settembre', 'Ottobre', 'Novembre', 'Dicembre',
          ];
          const MONTHS_SHORT = ['GEN', 'FEB', 'MAR', 'APR', 'MAG', 'GIU', 'LUG', 'AGO', 'SET', 'OTT', 'NOV', 'DIC'];

          if (t < 2.15) {
            // Phase 1: Day after day across all 12 months
            const monthFloat = interpolate(t, [0, 2.05], [0, 11.99], { extrapolateRight: 'clamp' });
            const monthIdx = Math.min(11, Math.floor(monthFloat));
            const dayProgress = Math.floor((monthFloat - monthIdx) * 28) + 1;
            const totalDaysChecked = Math.min(28, Math.max(1, dayProgress + 4));

            return (
              <CardShell>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                    <div
                      style={{
                        width: 64,
                        height: 64,
                        borderRadius: 18,
                        backgroundColor: 'rgba(255, 90, 31, 0.16)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      <CalendarCheck2 size={34} color={ACCENT} />
                    </div>
                    <div>
                      <div style={{ fontSize: 20, color: MUTED, fontWeight: 600 }}>OGNI SINGOLO GIORNO</div>
                      <div style={{ fontSize: 36, color: IVORY, fontWeight: 800 }}>{MONTHS_FULL[monthIdx]}</div>
                    </div>
                  </div>
                  <div
                    style={{
                      padding: '8px 16px',
                      borderRadius: 999,
                      backgroundColor: 'rgba(255, 90, 31, 0.16)',
                      color: ACCENT,
                      fontSize: 20,
                      fontWeight: 800,
                    }}
                  >
                    {monthIdx + 1} / 12
                  </div>
                </div>

                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(7, 1fr)',
                    gap: 10,
                  }}
                >
                  {Array.from({ length: 28 }, (_, idx) => {
                    const day = idx + 1;
                    const active = day <= totalDaysChecked;
                    const isCurrent = day === totalDaysChecked;
                    return (
                      <div
                        key={day}
                        style={{
                          height: 54,
                          borderRadius: 12,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          fontSize: 22,
                          fontWeight: 700,
                          backgroundColor: isCurrent
                            ? ACCENT
                            : active
                              ? 'rgba(255, 90, 31, 0.24)'
                              : '#17160F',
                          color: isCurrent ? '#100F09' : active ? IVORY : MUTED,
                          border: `1.5px solid ${active ? 'rgba(255, 90, 31, 0.6)' : 'rgba(245, 244, 239, 0.08)'}`,
                          transform: isCurrent ? 'scale(1.08)' : 'scale(1)',
                        }}
                      >
                        {active && !isCurrent ? '✓' : day}
                      </div>
                    );
                  })}
                </div>
              </CardShell>
            );
          }

          if (t < 3.32) {
            // Phase 2: Entire year view circled in orange
            const circleProg = interpolate(t, [2.16, 2.72], [0, 1], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            });

            return (
              <CardShell>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                    <div
                      style={{
                        width: 64,
                        height: 64,
                        borderRadius: 18,
                        backgroundColor: 'rgba(255, 90, 31, 0.16)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      <CalendarCheck2 size={34} color={ACCENT} />
                    </div>
                    <div>
                      <div style={{ fontSize: 20, color: MUTED, fontWeight: 600 }}>365 GIORNI L&apos;ANNO</div>
                      <div style={{ fontSize: 36, color: IVORY, fontWeight: 800 }}>Tutto l&apos;Anno</div>
                    </div>
                  </div>
                  <div style={{ fontSize: 22, color: ACCENT, fontWeight: 800 }}>12 MESI</div>
                </div>

                <div style={{ position: 'relative', padding: '16px 14px' }}>
                  <div
                    style={{
                      display: 'grid',
                      gridTemplateColumns: 'repeat(4, 1fr)',
                      gap: 12,
                    }}
                  >
                    {MONTHS_SHORT.map((m) => (
                      <div
                        key={m}
                        style={{
                          padding: '16px 10px',
                          borderRadius: 14,
                          backgroundColor: 'rgba(255, 90, 31, 0.14)',
                          border: '1px solid rgba(255, 90, 31, 0.45)',
                          display: 'flex',
                          flexDirection: 'column',
                          alignItems: 'center',
                          gap: 6,
                        }}
                      >
                        <span style={{ fontSize: 20, fontWeight: 800, color: IVORY }}>{m}</span>
                        <span style={{ fontSize: 14, fontWeight: 700, color: ACCENT }}>✓ Auto</span>
                      </div>
                    ))}
                  </div>

                  {/* Animated hand-drawn style orange circle around the entire year */}
                  <svg
                    viewBox="0 0 760 310"
                    style={{
                      position: 'absolute',
                      inset: -10,
                      width: 'calc(100% + 20px)',
                      height: 'calc(100% + 20px)',
                      pointerEvents: 'none',
                      overflow: 'visible',
                    }}
                  >
                    <rect
                      x="6"
                      y="6"
                      width="748"
                      height="298"
                      rx="36"
                      pathLength={1}
                      fill="none"
                      stroke={ACCENT}
                      strokeWidth="6"
                      strokeLinecap="round"
                      strokeDasharray={1}
                      strokeDashoffset={1 - circleProg}
                      style={{ filter: 'drop-shadow(0 0 12px rgba(255,90,31,0.75))' }}
                    />
                  </svg>
                </div>
              </CardShell>
            );
          }

          // Phase 3 (t >= 3.32s): "controllare la disponibilità"
          const localFrame = Math.max(0, frame - Math.round(3.32 * fps));
          const c1 = spring({ frame: localFrame, fps, config: SPRING_PRESETS.snappy });
          const c2 = spring({ frame: Math.max(0, localFrame - 8), fps, config: SPRING_PRESETS.snappy });
          const c3 = spring({ frame: Math.max(0, localFrame - 16), fps, config: SPRING_PRESETS.snappy });

          return (
            <CardShell>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                  <div
                    style={{
                      width: 64,
                      height: 64,
                      borderRadius: 18,
                      backgroundColor: 'rgba(255, 90, 31, 0.16)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <CalendarCheck2 size={34} color={ACCENT} />
                  </div>
                  <div>
                    <div style={{ fontSize: 20, color: MUTED, fontWeight: 600 }}>CALENDARIO FLOTTA</div>
                    <div style={{ fontSize: 34, color: IVORY, fontWeight: 800 }}>Controllo Disponibilità</div>
                  </div>
                </div>
                <div style={{ fontSize: 20, color: ACCENT, fontWeight: 700 }}>OGNI GIORNO</div>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                {[
                  { name: 'Fiat Panda', status: 'Libera ✓', ok: true, anim: c1 },
                  { name: 'Jeep Renegade', status: 'In consegna', ok: false, anim: c2 },
                  { name: 'Renault Clio', status: 'Libera ✓', ok: true, anim: c3 },
                ].map((car) => (
                  <div
                    key={car.name}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      padding: '18px 22px',
                      borderRadius: 18,
                      backgroundColor: '#17160F',
                      border: `1px solid ${car.ok ? 'rgba(34, 197, 94, 0.35)' : 'rgba(255, 90, 31, 0.45)'}`,
                      transform: `translateY(${interpolate(car.anim, [0, 1], [18, 0])}px)`,
                      opacity: car.anim,
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: 12, color: IVORY, fontSize: 24, fontWeight: 700 }}>
                      <Car size={26} color={ACCENT} />
                      <span>{car.name}</span>
                    </div>
                    <span
                      style={{
                        padding: '6px 14px',
                        borderRadius: 999,
                        backgroundColor: car.ok ? 'rgba(34, 197, 94, 0.16)' : 'rgba(255, 90, 31, 0.18)',
                        color: car.ok ? GREEN : '#FFD166',
                        fontSize: 20,
                        fontWeight: 700,
                      }}
                    >
                      {car.status}
                    </span>
                  </div>
                ))}
              </div>
            </CardShell>
          );
        })()}

        {/* 1b. Omino che scrive / copia dati a mano su carta */}
        {beat === 'scrivere_carta' && (
          <CardShell>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                <PenLine size={34} color="#FF6B6B" />
                <div style={{ fontSize: 34, fontWeight: 800, color: IVORY }}>Copiare i dati a mano</div>
              </div>
              <span
                style={{
                  padding: '6px 14px',
                  borderRadius: 999,
                  backgroundColor: 'rgba(255, 80, 80, 0.18)',
                  color: '#FF7B7B',
                  fontSize: 18,
                  fontWeight: 700,
                }}
              >
                RISCHIO ERRORE
              </span>
            </div>

            {/* Animated SVG little figure writing on paper */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '14px 0',
              }}
            >
              <svg width="460" height="230" viewBox="0 0 460 230" fill="none">
                {/* Paper sheet */}
                <rect x="210" y="95" width="180" height="110" rx="12" fill="#F5F4EF" />
                <rect x="230" y="116" width={Math.min(130, 30 + frame * 3)} height="8" rx="4" fill="#9E9A90" />
                <rect x="230" y="138" width={Math.max(0, Math.min(135, (frame - 18) * 3.5))} height="8" rx="4" fill="#9E9A90" />
                <rect x="230" y="160" width={Math.max(0, Math.min(110, (frame - 36) * 3.5))} height="8" rx="4" fill="#FF5A1F" />
                {/* Desk */}
                <rect x="40" y="198" width="380" height="14" rx="7" fill="#323029" />
                {/* Little figure (omino) */}
                <circle cx="130" cy="64" r="30" fill="#F5F4EF" />
                <path d="M90 198 C90 125, 170 125, 170 198 Z" fill="#FF5A1F" />
                {/* Animated writing arm + pen */}
                <g transform={`translate(${Math.sin(frame * 0.45) * 14}, ${Math.cos(frame * 0.9) * 4})`}>
                  <path d="M150 135 L238 148" stroke="#F5F4EF" strokeWidth="16" strokeLinecap="round" />
                  <path d="M236 146 L262 122" stroke="#FFD166" strokeWidth="8" strokeLinecap="round" />
                  <circle cx="235" cy="148" r="5" fill="#FF5A1F" />
                </g>
              </svg>
            </div>
          </CardShell>
        )}

        {/* 1c. Da "consulenza gratuita" a "piano d'azione chiaro" (42.22s -> 51.10s) */}
        {beat === 'consulenza_piano' && (() => {
          const t = frame / fps;

          if (t < 4.30) {
            // Phase 1: "Una consulenza gratuita dove veniamo noi da te di persona"
            // Animated little figure walking into a car -> driving -> arriving at Autonoleggio
            const walkX = interpolate(t, [0.15, 1.05], [44, 150], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            });
            const inCar = t >= 1.15 && t < 3.45;
            const ominoEnterOpacity = interpolate(t, [1.05, 1.25], [1, 0], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            });
            const ominoExitOpacity = interpolate(t, [3.40, 3.65], [0, 1], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            });
            const carX = interpolate(t, [1.35, 3.35], [125, 455], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            });
            const carBounce = inCar && t >= 1.35 && t <= 3.35 ? Math.sin(frame * 0.7) * 2.2 : 0;
            const wheelDeg = inCar && t >= 1.35 && t <= 3.35 ? (frame * 18) % 360 : 0;
            const arrivedPop = spring({
              frame: Math.max(0, frame - Math.round(3.35 * fps)),
              fps,
              config: SPRING_PRESETS.snappy,
            });

            return (
              <CardShell>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                    <div
                      style={{
                        width: 64,
                        height: 64,
                        borderRadius: 18,
                        backgroundColor: 'rgba(255, 90, 31, 0.16)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      <Users size={34} color={ACCENT} />
                    </div>
                    <div>
                      <div style={{ fontSize: 20, color: MUTED, fontWeight: 600 }}>DI PERSONA IN SEDE</div>
                      <div style={{ fontSize: 34, color: IVORY, fontWeight: 800 }}>Consulenza Gratuita</div>
                    </div>
                  </div>
                  <span
                    style={{
                      padding: '8px 18px',
                      borderRadius: 999,
                      backgroundColor: 'rgba(34, 197, 94, 0.16)',
                      color: GREEN,
                      fontSize: 20,
                      fontWeight: 800,
                    }}
                  >
                    100% GRATIS
                  </span>
                </div>

                {/* Animated SVG: Omino enters car -> drives -> arrives at Autonoleggio */}
                <div
                  style={{
                    padding: '18px 18px 14px',
                    borderRadius: 22,
                    backgroundColor: '#17160F',
                    border: '1px solid rgba(255, 90, 31, 0.28)',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 10,
                  }}
                >
                  <svg width="100%" height="220" viewBox="0 0 740 220" fill="none">
                    {/* Road */}
                    <rect x="20" y="178" width="700" height="22" rx="11" fill="#24221A" />
                    <line
                      x1="40"
                      y1="189"
                      x2="700"
                      y2="189"
                      stroke="rgba(255, 90, 31, 0.45)"
                      strokeWidth="3"
                      strokeDasharray="18 14"
                    />

                    {/* Left label: SoftwaRent */}
                    <text x="58" y="42" fill={ACCENT} fontSize="18" fontWeight="800" fontFamily="Inter, sans-serif">
                      SOFTWARENT
                    </text>

                    {/* Right building: AUTONOLEGGIO */}
                    <g transform="translate(565, 42)">
                      <rect x="0" y="28" width="145" height="108" rx="12" fill="#221E16" stroke={ACCENT} strokeWidth="2.5" />
                      <rect x="10" y="6" width="125" height="28" rx="8" fill={ACCENT} />
                      <text
                        x="72"
                        y="25"
                        textAnchor="middle"
                        fill="#100F09"
                        fontSize="13"
                        fontWeight="900"
                        fontFamily="Inter, sans-serif"
                      >
                        AUTONOLEGGIO
                      </text>
                      {/* Door & windows */}
                      <rect x="20" y="50" width="42" height="32" rx="6" fill="rgba(255, 90, 31, 0.22)" stroke="rgba(255,90,31,0.5)" strokeWidth="1.5" />
                      <rect x="78" y="50" width="46" height="86" rx="6" fill="#14120C" stroke="rgba(245,244,239,0.25)" strokeWidth="1.5" />
                      <circle cx="114" cy="94" r="3.5" fill={ACCENT} />
                    </g>

                    {/* Omino walking into car (left) — with trousers */}
                    {ominoEnterOpacity > 0.01 && (
                      <g
                        transform={`translate(${walkX}, ${102 + Math.abs(Math.sin(frame * 0.4)) * -4})`}
                        opacity={ominoEnterOpacity}
                      >
                        <circle cx="16" cy="12" r="11" fill={IVORY} />
                        <rect x="6" y="25" width="20" height="24" rx="8" fill={ACCENT} />
                        {/* Trousers */}
                        <path d="M8 47 L6 73 L14 73 L16 53 L18 73 L26 73 L24 47 Z" fill="#3B4252" />
                        {/* Shoes */}
                        <rect x="5" y="72" width="10" height="5" rx="2.5" fill={IVORY} />
                        <rect x="17" y="72" width="10" height="5" rx="2.5" fill={IVORY} />
                      </g>
                    )}

                    {/* Car */}
                    <g transform={`translate(${carX}, ${116 + carBounce})`}>
                      {/* Headlight beam while driving */}
                      {inCar && (
                        <polygon
                          points="118,28 178,10 178,50"
                          fill="rgba(255, 168, 76, 0.18)"
                        />
                      )}
                      {/* Car body */}
                      <path
                        d="M12 30 L26 8 C30 2, 38 0, 48 0 L84 0 C94 0, 102 4, 108 16 L120 26 C124 28, 126 34, 126 42 L126 50 C126 54, 122 56, 118 56 L8 56 C4 56, 0 52, 0 46 L0 36 C0 32, 4 30, 12 30 Z"
                        fill={ACCENT}
                      />
                      {/* Windows */}
                      <path d="M32 10 L58 10 L58 26 L22 26 Z" fill="#17160F" />
                      <path d="M64 10 L86 10 C92 10, 96 14, 100 26 L64 26 Z" fill="#17160F" />
                      {/* Omino visible inside car window */}
                      {inCar && <circle cx="76" cy="19" r="6" fill={IVORY} />}
                      {/* Wheels */}
                      <g transform={`translate(28, 56) rotate(${wheelDeg})`}>
                        <circle cx="0" cy="0" r="14" fill="#100F09" stroke={IVORY} strokeWidth="3.5" />
                        <circle cx="0" cy="0" r="4" fill={ACCENT} />
                      </g>
                      <g transform={`translate(98, 56) rotate(${wheelDeg})`}>
                        <circle cx="0" cy="0" r="14" fill="#100F09" stroke={IVORY} strokeWidth="3.5" />
                        <circle cx="0" cy="0" r="4" fill={ACCENT} />
                      </g>
                    </g>

                    {/* Omino stepping out at Autonoleggio — with trousers */}
                    {ominoExitOpacity > 0.01 && (
                      <g transform="translate(598, 102)" opacity={ominoExitOpacity}>
                        <circle cx="16" cy="12" r="11" fill={IVORY} />
                        <rect x="6" y="25" width="20" height="24" rx="8" fill={ACCENT} />
                        {/* Trousers */}
                        <path d="M8 47 L7 73 L14 73 L16 53 L18 73 L25 73 L24 47 Z" fill="#3B4252" />
                        {/* Shoes */}
                        <rect x="6" y="72" width="9" height="5" rx="2.5" fill={IVORY} />
                        <rect x="17" y="72" width="9" height="5" rx="2.5" fill={IVORY} />
                      </g>
                    )}
                  </svg>

                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'center',
                      opacity: 0.35 + arrivedPop * 0.65,
                      transform: `scale(${0.95 + arrivedPop * 0.05})`,
                    }}
                  >
                    <span
                      style={{
                        padding: '8px 20px',
                        borderRadius: 999,
                        backgroundColor: 'rgba(255, 90, 31, 0.14)',
                        border: '1px solid rgba(255, 90, 31, 0.4)',
                        color: IVORY,
                        fontSize: 20,
                        fontWeight: 700,
                      }}
                    >
                      Veniamo noi nel tuo autonoleggio ✓
                    </span>
                  </div>
                </div>
              </CardShell>
            );
          }

          if (t < 5.65) {
            // Phase 2: "analizziamo la tua attività" — thoughtful figure taking notes
            const localFrame = Math.max(0, frame - Math.round(4.30 * fps));
            const s1 = spring({ frame: localFrame, fps, config: SPRING_PRESETS.snappy });
            const s2 = spring({ frame: Math.max(0, localFrame - 8), fps, config: SPRING_PRESETS.snappy });
            const s3 = spring({ frame: Math.max(0, localFrame - 16), fps, config: SPRING_PRESETS.snappy });
            const penX = Math.sin(localFrame * 0.42) * 8;
            const penY = Math.cos(localFrame * 0.84) * 3;
            const dot1 = 0.35 + 0.65 * Math.abs(Math.sin(localFrame * 0.14));
            const dot2 = 0.35 + 0.65 * Math.abs(Math.sin(localFrame * 0.14 - 0.8));
            const dot3 = 0.35 + 0.65 * Math.abs(Math.sin(localFrame * 0.14 - 1.6));

            return (
              <CardShell>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                    <div
                      style={{
                        width: 64,
                        height: 64,
                        borderRadius: 18,
                        backgroundColor: 'rgba(255, 90, 31, 0.16)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      <ScanLine size={34} color={ACCENT} />
                    </div>
                    <div>
                      <div style={{ fontSize: 20, color: MUTED, fontWeight: 600 }}>ANALISI OPERATIVA</div>
                      <div style={{ fontSize: 34, color: IVORY, fontWeight: 800 }}>Analizziamo la Tua Attività</div>
                    </div>
                  </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: 22 }}>
                  {/* Thoughtful little figure taking notes */}
                  <div
                    style={{
                      width: 245,
                      flexShrink: 0,
                      borderRadius: 20,
                      backgroundColor: '#17160F',
                      border: '1px solid rgba(255, 90, 31, 0.28)',
                      padding: '12px 10px',
                      display: 'flex',
                      justifyContent: 'center',
                    }}
                  >
                    <svg width="220" height="210" viewBox="0 0 220 210" fill="none">
                      {/* Thought bubble */}
                      <circle cx="52" cy="52" r="4" fill={ACCENT} opacity={dot1} />
                      <circle cx="40" cy="36" r="6" fill={ACCENT} opacity={dot2} />
                      <rect x="14" y="6" width="58" height="26" rx="13" fill="rgba(255, 90, 31, 0.18)" stroke={ACCENT} strokeWidth="2" opacity={dot3} />
                      <text x="43" y="24" textAnchor="middle" fill={IVORY} fontSize="14" fontWeight="800" fontFamily="Inter, sans-serif">
                        • • •
                      </text>

                      {/* Omino (head + jacket + trousers) */}
                      <circle cx="84" cy="56" r="22" fill={IVORY} />
                      <rect x="58" y="82" width="52" height="58" rx="18" fill={ACCENT} />
                      {/* Trousers */}
                      <path d="M62 136 L60 192 L78 192 L84 152 L90 192 L108 192 L106 136 Z" fill="#3B4252" />
                      {/* Shoes */}
                      <rect x="58" y="190" width="22" height="8" rx="4" fill={IVORY} />
                      <rect x="88" y="190" width="22" height="8" rx="4" fill={IVORY} />

                      {/* Left arm raised to chin (thoughtful pose) */}
                      <path d="M62 100 L44 84 L68 72" stroke={IVORY} strokeWidth="11" strokeLinecap="round" strokeLinejoin="round" />

                      {/* Clipboard / notepad */}
                      <rect x="128" y="92" width="76" height="96" rx="10" fill={IVORY} />
                      <rect x="148" y="84" width="36" height="14" rx="5" fill="#9E9A90" />
                      <rect x="140" y="114" width={Math.min(50, 14 + localFrame * 1.4)} height="6" rx="3" fill={ACCENT} />
                      <rect x="140" y="132" width={Math.max(0, Math.min(52, (localFrame - 10) * 1.5))} height="6" rx="3" fill="#6F6B62" />
                      <rect x="140" y="150" width={Math.max(0, Math.min(44, (localFrame - 20) * 1.5))} height="6" rx="3" fill="#6F6B62" />

                      {/* Right arm + pen taking notes */}
                      <g transform={`translate(${penX}, ${penY})`}>
                        <path d="M108 138 L148 140" stroke={IVORY} strokeWidth="12" strokeLinecap="round" />
                        <path d="M148 140 L166 118" stroke="#FFD166" strokeWidth="6" strokeLinecap="round" />
                        <circle cx="147" cy="141" r="4" fill={ACCENT} />
                      </g>
                    </svg>
                  </div>

                  {/* Audit checklist */}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 12, flex: 1 }}>
                    {[
                      { label: 'Flotta & disponibilità', anim: s1 },
                      { label: 'Patenti & portale CaRGOS', anim: s2 },
                      { label: 'WhatsApp, Email & preventivi', anim: s3 },
                    ].map((item) => (
                      <div
                        key={item.label}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          padding: '15px 18px',
                          borderRadius: 16,
                          backgroundColor: '#17160F',
                          border: '1px solid rgba(255, 90, 31, 0.35)',
                          transform: `translateY(${interpolate(item.anim, [0, 1], [14, 0])}px)`,
                          opacity: item.anim,
                        }}
                      >
                        <span style={{ color: IVORY, fontSize: 21, fontWeight: 700 }}>{item.label}</span>
                        <CheckCircle2 size={24} color={ACCENT} />
                      </div>
                    ))}
                  </div>
                </div>
              </CardShell>
            );
          }

          // Phase 3 (t >= 5.65s): "e in 20-30 minuti esci con un piano d'azione chiaro"
          const localFrame = Math.max(0, frame - Math.round(5.65 * fps));
          const r1 = spring({ frame: localFrame, fps, config: SPRING_PRESETS.snappy });
          const r2 = spring({ frame: Math.max(0, localFrame - 14), fps, config: SPRING_PRESETS.snappy });
          const r3 = spring({ frame: Math.max(0, localFrame - 28), fps, config: SPRING_PRESETS.snappy });

          return (
            <CardShell>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                  <div
                    style={{
                      width: 64,
                      height: 64,
                      borderRadius: 18,
                      backgroundColor: 'rgba(255, 90, 31, 0.16)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <TrendingUp size={34} color={ACCENT} />
                  </div>
                  <div>
                    <div style={{ fontSize: 20, color: MUTED, fontWeight: 600 }}>RISULTATO IMMEDIATO</div>
                    <div style={{ fontSize: 34, color: IVORY, fontWeight: 800 }}>Piano d&apos;Azione Chiaro</div>
                  </div>
                </div>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 8,
                    padding: '8px 16px',
                    borderRadius: 999,
                    backgroundColor: 'rgba(255, 90, 31, 0.18)',
                    border: '1px solid rgba(255, 90, 31, 0.5)',
                    color: ACCENT,
                    fontSize: 20,
                    fontWeight: 800,
                  }}
                >
                  <Clock size={20} color={ACCENT} />
                  <span>20–30 MIN</span>
                </div>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                {[
                  { step: '01', title: 'Taglia i tempi morti e il lavoro manuale', anim: r1 },
                  { step: '02', title: 'Automatizza preventivi, patenti e CaRGOS', anim: r2 },
                  { step: '03', title: 'Roadmap pronta da applicare subito', anim: r3 },
                ].map((row) => (
                  <div
                    key={row.step}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 16,
                      padding: '18px 22px',
                      borderRadius: 18,
                      backgroundColor: '#17160F',
                      border: '1px solid rgba(34, 197, 94, 0.32)',
                      transform: `translateY(${interpolate(row.anim, [0, 1], [18, 0])}px)`,
                      opacity: row.anim,
                    }}
                  >
                    <span
                      style={{
                        width: 44,
                        height: 44,
                        borderRadius: 12,
                        backgroundColor: ACCENT,
                        color: '#100F09',
                        fontSize: 20,
                        fontWeight: 900,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0,
                      }}
                    >
                      {row.step}
                    </span>
                    <span style={{ color: IVORY, fontSize: 23, fontWeight: 700, flex: 1 }}>{row.title}</span>
                    <CheckCircle2 size={24} color={GREEN} />
                  </div>
                ))}
              </div>
            </CardShell>
          );
        })()}

        {/* 1. Patente + CaRGOS AI scan */}
        {beat === 'patente' && (
          <CardShell>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                <div
                  style={{
                    width: 64,
                    height: 64,
                    borderRadius: 18,
                    backgroundColor: 'rgba(255, 90, 31, 0.16)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <ScanLine size={34} color={ACCENT} />
                </div>
                <div>
                  <div style={{ fontSize: 20, color: MUTED, fontWeight: 600 }}>PORTALE QUESTURA</div>
                  <div style={{ fontSize: 36, color: IVORY, fontWeight: 800 }}>Lettura Patente AI</div>
                </div>
              </div>
              <div
                style={{
                  fontSize: 22,
                  color: '#FF6B6B',
                  textDecoration: 'line-through',
                  fontWeight: 600,
                }}
              >
                Copia a mano
              </div>
            </div>

            {/* Animated laser scan bar */}
            <div
              style={{
                position: 'relative',
                borderRadius: 22,
                backgroundColor: '#17160F',
                border: '1px solid rgba(245, 244, 239, 0.14)',
                padding: 28,
                overflow: 'hidden',
                display: 'flex',
                flexDirection: 'column',
                gap: 14,
              }}
            >
              <div
                style={{
                  position: 'absolute',
                  left: 0,
                  right: 0,
                  height: 4,
                  background: `linear-gradient(90deg, transparent, ${ACCENT}, transparent)`,
                  boxShadow: `0 0 22px ${ACCENT}`,
                  top: `${((frame * 2.5) % 100)}%`,
                }}
              />
              <div style={{ fontSize: 24, color: MUTED }}>Nome & Cognome: <strong style={{ color: IVORY }}>Auto-compilato</strong></div>
              <div style={{ fontSize: 24, color: MUTED }}>Numero Patente: <strong style={{ color: IVORY }}>Letto in 2 sec</strong></div>
              <div style={{ fontSize: 24, color: MUTED }}>Invio CaRGOS: <strong style={{ color: GREEN }}>Automatico ✓</strong></div>
            </div>

            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 14,
                padding: '18px 24px',
                borderRadius: 18,
                backgroundColor: 'rgba(34, 197, 94, 0.14)',
                border: '1px solid rgba(34, 197, 94, 0.45)',
                transform: `scale(${interpolate(p2, [0, 1], [0.9, 1])})`,
                opacity: p2,
              }}
            >
              <CheckCircle2 size={32} color={GREEN} />
              <span style={{ fontSize: 28, fontWeight: 700, color: IVORY }}>
                Zero errori. Zero perdite di tempo.
              </span>
            </div>
          </CardShell>
        )}

        {/* 2. Notte / Traduttore WhatsApp multilingua */}
        {beat === 'notte' && (
          <CardShell>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                <Moon size={36} color="#FFD166" />
                <div style={{ fontSize: 34, fontWeight: 800, color: IVORY }}>Ore 02:30 · Dormi tranquillo</div>
              </div>
              <Globe size={32} color={ACCENT} />
            </div>

            <div
              style={{
                padding: '20px 24px',
                borderRadius: 20,
                backgroundColor: '#191811',
                border: '1px solid rgba(245, 244, 239, 0.12)',
                transform: `translateY(${interpolate(p1, [0, 1], [24, 0])}px)`,
                opacity: p1,
              }}
            >
              <div style={{ fontSize: 18, color: '#FFD166', fontWeight: 700 }}>🇵🇱 Turista (Polacco)</div>
              <div style={{ fontSize: 26, color: IVORY, marginTop: 6 }}>"Cześć! Czy macie wolne auto na jutro?"</div>
            </div>

            <div
              style={{
                padding: '20px 24px',
                borderRadius: 20,
                backgroundColor: '#191811',
                border: '1px solid rgba(245, 244, 239, 0.12)',
                transform: `translateY(${interpolate(p2, [0, 1], [24, 0])}px)`,
                opacity: p2,
              }}
            >
              <div style={{ fontSize: 18, color: '#FFD166', fontWeight: 700 }}>🇩🇪 Turista (Tedesco)</div>
              <div style={{ fontSize: 26, color: IVORY, marginTop: 6 }}>"Hallo, wie viel kostet ein Auto pro Tag?"</div>
            </div>

            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 14,
                padding: '20px 24px',
                borderRadius: 20,
                backgroundColor: 'rgba(255, 90, 31, 0.16)',
                border: `1px solid ${ACCENT}`,
                transform: `scale(${interpolate(p3, [0, 1], [0.92, 1])})`,
                opacity: p3,
              }}
            >
              <MessageCircle size={32} color={ACCENT} />
              <span style={{ fontSize: 26, fontWeight: 700, color: IVORY }}>
                L’AI risponde subito nella loro lingua ✓
              </span>
            </div>
          </CardShell>
        )}

        {/* 3. Molto più libero */}
        {beat === 'libero' && (
          <CardShell>
            <div style={{ textAlign: 'center', padding: '24px 0' }}>
              <div style={{ fontSize: 26, color: MUTED, fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase' }}>
                Il risultato?
              </div>
              <div
                style={{
                  fontSize: 78,
                  fontWeight: 900,
                  color: IVORY,
                  lineHeight: 1.05,
                  marginTop: 18,
                  transform: `scale(${interpolate(p1, [0, 1], [0.85, 1])})`,
                }}
              >
                Molto più <span style={{ color: ACCENT }}>libero.</span>
              </div>
              <div
                style={{
                  marginTop: 24,
                  fontSize: 28,
                  color: GREEN,
                  fontWeight: 700,
                  opacity: p2,
                }}
              >
                Meno telefono. Zero ansia. Più tempo per te.
              </div>
            </div>
          </CardShell>
        )}

        {/* 4. Cavalcare l'onda dell'AI */}
        {beat === 'onda_ai' && (
          <CardShell>
            <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
              <TrendingUp size={40} color={ACCENT} />
              <div style={{ fontSize: 36, fontWeight: 800, color: IVORY }}>
                Cavalca l’onda dell’<span style={{ color: ACCENT }}>AI</span>
              </div>
            </div>

            <div
              style={{
                padding: '22px 26px',
                borderRadius: 20,
                backgroundColor: '#191811',
                border: '1px solid rgba(245, 244, 239, 0.14)',
                fontSize: 28,
                color: IVORY,
                fontWeight: 600,
                opacity: p1,
              }}
            >
              “Non sai da dove cominciare?”
            </div>

            <div
              style={{
                padding: '22px 26px',
                borderRadius: 20,
                backgroundColor: '#191811',
                border: '1px solid rgba(245, 244, 239, 0.14)',
                fontSize: 28,
                color: IVORY,
                fontWeight: 600,
                opacity: p2,
              }}
            >
              “Non vuoi stravolgere il tuo modo di lavorare?”
            </div>
          </CardShell>
        )}

        {/* 5. Supporto a 360° vs gestionali preconfezionati */}
        {beat === 'supporto_360' && (
          <CardShell>
            <div style={{ fontSize: 22, color: ACCENT, fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase' }}>
              Non il solito gestionale preconfezionato
            </div>
            <div style={{ fontSize: 48, fontWeight: 900, color: IVORY, lineHeight: 1.1 }}>
              Ti seguiamo a <span style={{ color: ACCENT }}>360°</span>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginTop: 8 }}>
              {[
                'CaRGOS automatico',
                'Sito prenotazioni',
                'WhatsApp AI 24/7',
                'Supporto dedicato',
              ].map((item, idx) => (
                <div
                  key={item}
                  style={{
                    padding: '20px 22px',
                    borderRadius: 18,
                    backgroundColor: 'rgba(255, 90, 31, 0.10)',
                    border: '1px solid rgba(255, 90, 31, 0.35)',
                    color: IVORY,
                    fontSize: 24,
                    fontWeight: 700,
                    display: 'flex',
                    alignItems: 'center',
                    gap: 10,
                    opacity: idx < 2 ? p1 : p2,
                  }}
                >
                  <CheckCircle2 size={24} color={ACCENT} />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </CardShell>
        )}

        {/* 6. Consulenza gratuita 20-30 min da te */}
        {beat === 'consulenza' && (
          <CardShell>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <span
                style={{
                  padding: '8px 18px',
                  borderRadius: 999,
                  backgroundColor: ACCENT,
                  color: '#100F09',
                  fontSize: 20,
                  fontWeight: 800,
                }}
              >
                CONSULENZA GRATUITA
              </span>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: IVORY, fontSize: 24, fontWeight: 700 }}>
                <Clock size={26} color={ACCENT} />
                <span>20–30 min</span>
              </div>
            </div>

            <div style={{ fontSize: 42, fontWeight: 900, color: IVORY, lineHeight: 1.15 }}>
              Veniamo noi da te di persona
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              {[
                'Analizziamo la tua attività reale',
                'Esci con un piano d’azione chiaro',
              ].map((txt, idx) => (
                <div
                  key={txt}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 14,
                    fontSize: 26,
                    color: MUTED,
                    fontWeight: 600,
                    opacity: idx === 0 ? p1 : p2,
                  }}
                >
                  <CheckCircle2 size={28} color={GREEN} />
                  <span style={{ color: IVORY }}>{txt}</span>
                </div>
              ))}
            </div>
          </CardShell>
        )}

        {/* 7. Garanzia + CTA finale */}
        {beat === 'garanzia' && (
          <CardShell>
            <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
              <ShieldCheck size={48} color={GREEN} />
              <div style={{ fontSize: 38, fontWeight: 900, color: IVORY }}>
                Soddisfatto o <span style={{ color: GREEN }}>rimborsato</span>
              </div>
            </div>

            <div style={{ fontSize: 28, color: MUTED, lineHeight: 1.4, opacity: p1 }}>
              Prima dell’ennesima estate caotica, cominciamo con <strong style={{ color: IVORY }}>un solo passo oggi.</strong>
            </div>

            <div
              style={{
                marginTop: 8,
                padding: '24px 32px',
                borderRadius: 999,
                backgroundColor: IVORY,
                color: '#100F09',
                fontSize: 30,
                fontWeight: 800,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 14,
                transform: `scale(${interpolate(p2, [0, 1], [0.92, 1])})`,
                opacity: p2,
              }}
            >
              <span>Prenota Consulenza Gratuita</span>
              <ArrowRight size={30} color="#100F09" />
            </div>
          </CardShell>
        )}
      </div>
    </AbsoluteFill>
  );
};

/**
 * Floating icon badges hovering above the speaker's open hand (3.70s -> 6.90s):
 * 1. Turisti (3.70 -> 4.40s)
 * 2. Potenziali clienti (4.40 -> 5.75s)
 * 3. WhatsApp (5.75 -> 6.90s)
 */
export const HandFloatingBadges: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  let label = '';
  let color = ACCENT;
  let icon: React.ReactNode = null;
  let localStart = 0;

  if (t < 0.70) {
    label = 'Turisti';
    color = ACCENT;
    icon = (
      <Img
        src={staticFile('icons/turisti.png')}
        style={{
          width: 220,
          height: 220,
          objectFit: 'contain',
          filter: 'drop-shadow(0 12px 24px rgba(0,0,0,0.85)) drop-shadow(0 0 18px rgba(255,90,31,0.35))',
        }}
      />
    );
    localStart = 0;
  } else if (t < 2.05) {
    label = 'Potenziali clienti';
    color = ACCENT;
    icon = (
      <Img
        src={staticFile('icons/clienti.png')}
        style={{
          width: 220,
          height: 220,
          objectFit: 'contain',
          filter: 'drop-shadow(0 12px 24px rgba(0,0,0,0.85)) drop-shadow(0 0 18px rgba(255,90,31,0.35))',
        }}
      />
    );
    localStart = Math.round(0.70 * fps);
  } else if (t < 2.75) {
    label = 'WhatsApp';
    color = '#25D366';
    icon = (
      <div
        style={{
          width: 220,
          height: 220,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          filter: 'drop-shadow(0 12px 24px rgba(0,0,0,0.85)) drop-shadow(0 0 18px rgba(37,211,102,0.4))',
        }}
      >
        <MessageCircle size={185} color="#25D366" fill="rgba(37, 211, 102, 0.25)" strokeWidth={2.2} />
      </div>
    );
    localStart = Math.round(2.05 * fps);
  } else {
    label = 'Email';
    color = ACCENT;
    icon = (
      <div
        style={{
          width: 220,
          height: 220,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          filter: 'drop-shadow(0 12px 24px rgba(0,0,0,0.85)) drop-shadow(0 0 18px rgba(255,90,31,0.45))',
        }}
      >
        <Mail size={185} color={ACCENT} fill="rgba(255, 90, 31, 0.22)" strokeWidth={2.2} />
      </div>
    );
    localStart = Math.round(2.75 * fps);
  }

  const pop = spring({
    frame: Math.max(0, frame - localStart),
    fps,
    config: SPRING_PRESETS.snappy,
  });
  const floatY = Math.sin(frame * 0.14) * 6;

  return (
    <AbsoluteFill style={{ pointerEvents: 'none' }}>
      <div
        style={{
          position: 'absolute',
          right: 68,
          bottom: 300,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 6,
          transform: `translateY(${floatY + (1 - pop) * 20}px) scale(${0.75 + pop * 0.25})`,
          opacity: pop,
        }}
      >
        {icon}
        <span
          style={{
            fontFamily: 'Inter, system-ui, sans-serif',
            fontSize: 28,
            fontWeight: 800,
            color: IVORY,
            whiteSpace: 'nowrap',
            textShadow: `0 4px 16px rgba(0,0,0,0.95), 0 0 14px ${color}66`,
          }}
        >
          {label}
        </span>
      </div>
    </AbsoluteFill>
  );
};

/**
 * Two large transparent illustrations above the speaker's two open hands (31.02s -> 34.55s):
 * 1. "Non sai da dove cominciare" (31.02s -> 34.55s) — left hand
 * 2. "Non vuoi cambiare il tuo modo di lavorare" (32.50s -> 34.55s) — right hand
 */
export const DoubtHandsBadges: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const pop1 = spring({ frame, fps, config: SPRING_PRESETS.snappy });
  const pop2 = spring({ frame: Math.max(0, frame - Math.round(1.48 * fps)), fps, config: SPRING_PRESETS.snappy });
  const exit = spring({
    frame: Math.max(0, frame - Math.max(0, durationInFrames - 10)),
    fps,
    config: SPRING_PRESETS.snappy,
  });

  const float1 = Math.sin(frame * 0.14) * 6;
  const float2 = Math.cos(frame * 0.14) * 6;
  const exitMult = 1 - exit;

  return (
    <AbsoluteFill style={{ pointerEvents: 'none' }}>
      {/* Left: Non sai da dove cominciare */}
      <div
        style={{
          position: 'absolute',
          left: 34,
          bottom: 400,
          transform: `translateY(${float1 + (1 - pop1) * 32}px) scale(${(0.45 + pop1 * 0.55) * (0.9 + exitMult * 0.1)})`,
          opacity: pop1 * exitMult,
          filter: 'drop-shadow(0 16px 32px rgba(0,0,0,0.88)) drop-shadow(0 0 22px rgba(255,90,31,0.38))',
        }}
      >
        <Img
          src={staticFile('icons/dove_cominciare.png')}
          style={{ width: 370, height: 370, objectFit: 'contain' }}
        />
      </div>

      {/* Right: Non vuoi cambiare il tuo modo di lavorare */}
      <div
        style={{
          position: 'absolute',
          right: 34,
          bottom: 400,
          transform: `translateY(${float2 + (1 - pop2) * 32}px) scale(${(0.45 + pop2 * 0.55) * (0.9 + exitMult * 0.1)})`,
          opacity: pop2 * exitMult,
          filter: 'drop-shadow(0 16px 32px rgba(0,0,0,0.88)) drop-shadow(0 0 22px rgba(255,90,31,0.38))',
        }}
      >
        <Img
          src={staticFile('icons/cambiare_lavoro.png')}
          style={{ width: 370, height: 370, objectFit: 'contain' }}
        />
      </div>
    </AbsoluteFill>
  );
};

/**
 * 360° SoftwaRent badge materializing between the speaker's hands (40.50s -> 42.25s)
 * with a larger burst-appearance animation synced to "ti seguiamo a 360 gradi".
 */
export const Hands360Badge: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const enter = spring({
    frame,
    fps,
    config: { damping: 11, stiffness: 160, mass: 0.7 },
  });
  const exit = spring({
    frame: Math.max(0, frame - Math.max(0, durationInFrames - 10)),
    fps,
    config: SPRING_PRESETS.snappy,
  });

  const scale = interpolate(enter, [0, 0.75, 1], [0.05, 1.12, 1.0]) * (1 - exit * 0.25);
  const opacity = interpolate(enter, [0, 0.25, 1], [0, 1, 1], { extrapolateRight: 'clamp' }) * (1 - exit);
  const burstScale = interpolate(enter, [0, 1], [0.4, 1.45]);
  const burstOpacity = interpolate(enter, [0, 0.35, 1], [0.9, 0.5, 0], { extrapolateRight: 'clamp' });
  const ringDeg = interpolate(frame, [0, Math.max(1, durationInFrames - 1)], [-90, 270]);
  const floatY = Math.sin(frame * 0.18) * 6;

  return (
    <AbsoluteFill style={{ pointerEvents: 'none' }}>
      {/* Radial appearance glow burst */}
      <div
        style={{
          position: 'absolute',
          left: '50%',
          bottom: 360,
          width: 420,
          height: 420,
          borderRadius: 999,
          background: 'radial-gradient(circle, rgba(255,90,31,0.55) 0%, rgba(255,168,76,0.18) 45%, transparent 72%)',
          transform: `translate(-50%, 0) scale(${burstScale})`,
          opacity: burstOpacity,
        }}
      />

      <div
        style={{
          position: 'absolute',
          left: '50%',
          bottom: 360,
          transform: `translate(-50%, ${floatY}px) scale(${scale})`,
          opacity,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          filter: 'drop-shadow(0 18px 38px rgba(0,0,0,0.92)) drop-shadow(0 0 34px rgba(255,90,31,0.65))',
        }}
      >
        <svg width="390" height="390" viewBox="0 0 260 260" fill="none">
          <defs>
            <linearGradient id="sr360Grad" x1="20" y1="20" x2="240" y2="240" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FFA84C" />
              <stop offset="50%" stopColor="#FF5A1F" />
              <stop offset="100%" stopColor="#E63946" />
            </linearGradient>
            <linearGradient id="sr360Inner" x1="60" y1="60" x2="200" y2="200" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#2A140B" />
              <stop offset="100%" stopColor="#120B08" />
            </linearGradient>
          </defs>

          {/* Rotating 360 orbital ring with arrows */}
          <g transform={`rotate(${ringDeg} 130 130)`}>
            <path
              d="M 130 20 A 110 110 0 1 1 36 188"
              stroke="url(#sr360Grad)"
              strokeWidth="15"
              strokeLinecap="round"
            />
            <polygon points="130,6 156,22 128,38" fill="#FFA84C" />
            <path
              d="M 130 240 A 110 110 0 0 1 26 90"
              stroke="url(#sr360Grad)"
              strokeWidth="11"
              strokeLinecap="round"
              strokeDasharray="16 14"
              opacity="0.9"
            />
          </g>

          {/* Center 3D badge */}
          <circle cx="130" cy="130" r="82" fill="url(#sr360Inner)" stroke="url(#sr360Grad)" strokeWidth="7" />
          <text
            x="130"
            y="148"
            textAnchor="middle"
            fontFamily="Inter, system-ui, sans-serif"
            fontWeight="900"
            fontSize="64"
            fill="url(#sr360Grad)"
            letterSpacing="-2"
          >
            360°
          </text>
        </svg>
      </div>
    </AbsoluteFill>
  );
};
