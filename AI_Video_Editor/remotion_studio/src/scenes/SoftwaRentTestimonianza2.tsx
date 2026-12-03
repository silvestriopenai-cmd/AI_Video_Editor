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
import {
  AlertTriangle,
  ArrowRight,
  Calendar,
  Car,
  Check,
  CheckCircle2,
  Clock,
  Layers,
  MessageCircle,
  Quote,
  RefreshCw,
  ShieldAlert,
  Smartphone,
  Sparkles,
  Star,
  Users,
  Wifi,
  WifiOff,
  Zap,
} from 'lucide-react';
import { FONTS, SPRING_PRESETS } from '../constants';

export const SOFTWARENT_TESTIMONIANZA2_FRAMES = 1050; // 35s @ 30fps, 1080x1920

const SR = {
  bg: '#0B0A07',
  surface: '#15130E',
  surfaceLight: '#1E1B14',
  orange: '#FF5A1F',
  orangeSoft: 'rgba(255, 90, 31, 0.16)',
  orangeBorder: 'rgba(255, 90, 31, 0.42)',
  ivory: '#F5F4EF',
  ivoryMuted: 'rgba(245, 244, 239, 0.72)',
  ivoryDim: 'rgba(245, 244, 239, 0.46)',
  green: '#22C55E',
  greenSoft: 'rgba(34, 197, 94, 0.16)',
  red: '#EF4444',
  redSoft: 'rgba(239, 68, 68, 0.18)',
  waBg: '#0B141A',
  waHeader: '#1F2C34',
  waBubbleIn: '#202C33',
  waBubbleOut: '#005C4B',
  waGreen: '#25D366',
  border: 'rgba(245, 244, 239, 0.12)',
} as const;

const SCENES = [
  { start: 0, duration: 180, label: 'SENZA SYNC', color: SR.orange },
  { start: 180, duration: 210, label: 'OVERBOOKING', color: SR.red },
  { start: 390, duration: 210, label: 'OBIEZIONI', color: SR.orange },
  { start: 600, duration: 240, label: 'SINCRONIZZATO', color: SR.green },
  { start: 840, duration: 210, label: 'SOFTWARENT', color: SR.orange },
] as const;

/**
 * Reusable realistic SVG + HTML Phone Shell for Dual-Partner Split-Screen storytelling.
 */
const PhoneMockup: React.FC<{
  partnerName: string;
  locationTag: string;
  accentColor: string;
  statusOnline?: boolean;
  timeStr?: string;
  width?: number;
  height?: number;
  highlightBorder?: string;
  children: React.ReactNode;
}> = ({
  partnerName,
  locationTag,
  accentColor,
  statusOnline = false,
  timeStr = '14:32',
  width = 456,
  height = 820,
  highlightBorder,
  children,
}) => {
  return (
    <div
      style={{
        width,
        height,
        position: 'relative',
        borderRadius: 46,
        padding: 12,
        background: 'linear-gradient(160deg, #2A2720 0%, #14120E 60%, #1F1C16 100%)',
        boxShadow: highlightBorder
          ? `0 24px 64px rgba(0,0,0,0.72), 0 0 0 3px ${highlightBorder}, 0 0 38px ${highlightBorder}55`
          : '0 24px 60px rgba(0,0,0,0.68), 0 0 0 2px rgba(245,244,239,0.14)',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      {/* Subtle SVG metallic bezel & side buttons */}
      <svg
        width={width}
        height={height}
        viewBox={`0 0 ${width} ${height}`}
        style={{
          position: 'absolute',
          inset: 0,
          pointerEvents: 'none',
          overflow: 'visible',
        }}
      >
        <rect
          x="1"
          y="1"
          width={width - 2}
          height={height - 2}
          rx="45"
          fill="none"
          stroke="rgba(255,255,255,0.12)"
          strokeWidth="1.5"
        />
        {/* Side power button */}
        <rect x={width + 1} y={180} width="4" height="72" rx="2" fill="#353129" />
        {/* Volume buttons */}
        <rect x={-5} y={160} width="4" height="46" rx="2" fill="#353129" />
        <rect x={-5} y={220} width="4" height="46" rx="2" fill="#353129" />
      </svg>

      {/* Inner Screen */}
      <div
        style={{
          flex: 1,
          borderRadius: 36,
          backgroundColor: SR.waBg,
          overflow: 'hidden',
          display: 'flex',
          flexDirection: 'column',
          position: 'relative',
          border: '1px solid rgba(255,255,255,0.06)',
        }}
      >
        {/* Dynamic Island & Status Bar */}
        <div
          style={{
            height: 46,
            padding: '0 22px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            backgroundColor: '#0A1014',
            position: 'relative',
          }}
        >
          <span
            style={{
              fontFamily: FONTS.mono,
              fontSize: 16,
              fontWeight: 700,
              color: SR.ivory,
            }}
          >
            {timeStr}
          </span>
          {/* Dynamic island pill */}
          <div
            style={{
              position: 'absolute',
              left: '50%',
              top: 10,
              transform: 'translateX(-50%)',
              width: 96,
              height: 24,
              borderRadius: 14,
              backgroundColor: '#000000',
              border: '1px solid rgba(255,255,255,0.08)',
            }}
          />
          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            {statusOnline ? (
              <Wifi size={16} color={SR.green} />
            ) : (
              <WifiOff size={16} color={SR.red} />
            )}
            <div
              style={{
                width: 24,
                height: 12,
                borderRadius: 3,
                border: '1.5px solid rgba(245,244,239,0.65)',
                padding: 1.5,
                display: 'flex',
              }}
            >
              <div
                style={{
                  width: '78%',
                  height: '100%',
                  borderRadius: 1.5,
                  backgroundColor: statusOnline ? SR.green : SR.ivory,
                }}
              />
            </div>
          </div>
        </div>

        {/* Partner Identity Header */}
        <div
          style={{
            padding: '14px 18px',
            backgroundColor: SR.waHeader,
            borderBottom: '1px solid rgba(255,255,255,0.08)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div
              style={{
                width: 40,
                height: 40,
                borderRadius: 20,
                backgroundColor: `${accentColor}26`,
                border: `2px solid ${accentColor}`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontFamily: FONTS.heading,
                fontWeight: 900,
                fontSize: 18,
                color: accentColor,
              }}
            >
              {partnerName.slice(0, 1)}
            </div>
            <div>
              <div
                style={{
                  fontFamily: FONTS.heading,
                  fontWeight: 800,
                  fontSize: 20,
                  color: SR.ivory,
                  lineHeight: 1.1,
                }}
              >
                {partnerName}
              </div>
              <div
                style={{
                  fontFamily: FONTS.mono,
                  fontSize: 13,
                  color: SR.ivoryMuted,
                  marginTop: 2,
                }}
              >
                {locationTag}
              </div>
            </div>
          </div>
          <div
            style={{
              padding: '5px 10px',
              borderRadius: 99,
              backgroundColor: statusOnline ? SR.greenSoft : 'rgba(239,68,68,0.16)',
              border: `1px solid ${statusOnline ? SR.green : SR.red}66`,
              fontFamily: FONTS.mono,
              fontSize: 11,
              fontWeight: 700,
              color: statusOnline ? SR.green : SR.red,
            }}
          >
            {statusOnline ? 'LIVE' : 'NO SYNC'}
          </div>
        </div>

        {/* Phone Body */}
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', position: 'relative' }}>
          {children}
        </div>
      </div>
    </div>
  );
};

/**
 * SCENE 1 (0s - 6s | frames 0-180)
 * Hook: Split-screen Socio 1 vs Nicola — WhatsApp + Calendar gratis -> entrambi bloccano l'UNICA auto!
 */
const Scene1Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const headerEnter = spring({ frame, fps, config: SPRING_PRESETS.snappy });
  const leftPhoneEnter = spring({ frame: frame - 8, fps, config: SPRING_PRESETS.smooth });
  const rightPhoneEnter = spring({ frame: frame - 14, fps, config: SPRING_PRESETS.smooth });
  const msg1Enter = spring({ frame: frame - 26, fps, config: SPRING_PRESETS.snappy });
  const msg2Enter = spring({ frame: frame - 42, fps, config: SPRING_PRESETS.snappy });
  const reply1Enter = spring({ frame: frame - 64, fps, config: SPRING_PRESETS.snappy });
  const reply2Enter = spring({ frame: frame - 78, fps, config: SPRING_PRESETS.snappy });
  const quote2Enter = spring({ frame: frame - 55, fps, config: SPRING_PRESETS.snappy });
  const carBadgeEnter = spring({ frame: frame - 102, fps, config: SPRING_PRESETS.bouncy });
  const footerEnter = spring({ frame: frame - 122, fps, config: SPRING_PRESETS.snappy });

  const pulseNoSync = 0.72 + 0.28 * Math.sin(frame * 0.24);

  return (
    <AbsoluteFill style={{ padding: '148px 44px 128px 44px', display: 'flex', flexDirection: 'column' }}>
      {/* Top Quote Headline */}
      <div
        style={{
          transform: `translateY(${(1 - headerEnter) * -28}px)`,
          opacity: headerEnter,
          marginBottom: 24,
        }}
      >
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 10,
            padding: '8px 18px',
            borderRadius: 99,
            backgroundColor: SR.orangeSoft,
            border: `1px solid ${SR.orangeBorder}`,
            marginBottom: 14,
          }}
        >
          <MessageCircle size={18} color={SR.orange} />
          <span
            style={{
              fontFamily: FONTS.mono,
              fontSize: 16,
              fontWeight: 700,
              color: SR.orange,
              letterSpacing: '0.06em',
            }}
          >
            WHATSAPP + CALENDAR GRATIS
          </span>
        </div>

        <div
          style={{
            fontFamily: FONTS.heading,
            fontSize: 44,
            fontWeight: 900,
            lineHeight: 1.12,
            color: SR.ivory,
            letterSpacing: '-0.02em',
          }}
        >
          «WhatsApp + Calendar gratis...
          <span
            style={{
              display: 'block',
              marginTop: 8,
              opacity: quote2Enter,
              transform: `translateY(${(1 - quote2Enter) * 14}px)`,
              color: SR.ivoryMuted,
              fontSize: 34,
              fontWeight: 700,
            }}
          >
            ma non stando sempre insieme, bloccavamo entrambi{' '}
            <span style={{ color: SR.orange, fontWeight: 900 }}>
              l&apos;UNICA auto disponibile!
            </span>
            »
          </span>
        </div>
      </div>

      {/* Split-Screen Dual Phones */}
      <div
        style={{
          flex: 1,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          position: 'relative',
          gap: 24,
        }}
      >
        {/* Center Vertical Dashed Split Divider */}
        <div
          style={{
            position: 'absolute',
            left: '50%',
            top: 16,
            bottom: 16,
            transform: 'translateX(-50%)',
            width: 2,
            borderLeft: '3px dashed rgba(239, 68, 68, 0.45)',
            zIndex: 10,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <div
            style={{
              padding: '12px 14px',
              borderRadius: 99,
              backgroundColor: '#1E1111',
              border: `2px solid ${SR.red}`,
              boxShadow: `0 0 28px rgba(239,68,68,${0.38 * pulseNoSync})`,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 4,
              transform: `scale(${0.96 + 0.06 * pulseNoSync})`,
            }}
          >
            <WifiOff size={24} color={SR.red} />
            <span
              style={{
                fontFamily: FONTS.mono,
                fontSize: 11,
                fontWeight: 800,
                color: SR.red,
                whiteSpace: 'nowrap',
              }}
            >
              SEPARATI
            </span>
          </div>
        </div>

        {/* LEFT PHONE — SOCIO 1 */}
        <div
          style={{
            transform: `translateX(${(1 - leftPhoneEnter) * -90}px)`,
            opacity: leftPhoneEnter,
          }}
        >
          <PhoneMockup
            partnerName="SOCIO 1"
            locationTag="In ufficio · WhatsApp"
            accentColor="#38BDF8"
            statusOnline={false}
            width={464}
            height={780}
          >
            <div style={{ padding: 18, display: 'flex', flexDirection: 'column', gap: 14, flex: 1 }}>
              {/* Incoming Client Bubble */}
              <div
                style={{
                  transform: `scale(${0.86 + 0.14 * msg1Enter}) translateY(${(1 - msg1Enter) * 14}px)`,
                  opacity: msg1Enter,
                  alignSelf: 'flex-start',
                  maxWidth: '88%',
                  backgroundColor: SR.waBubbleIn,
                  padding: '14px 16px',
                  borderRadius: '4px 18px 18px 18px',
                  border: '1px solid rgba(255,255,255,0.06)',
                }}
              >
                <div style={{ fontFamily: FONTS.mono, fontSize: 12, color: '#38BDF8', fontWeight: 700, marginBottom: 4 }}>
                  Cliente Marco
                </div>
                <div style={{ fontFamily: FONTS.heading, fontSize: 20, color: SR.ivory, lineHeight: 1.3 }}>
                  Ciao! Avete una Fiat Panda libera per oggi alle 15:00?
                </div>
                <div style={{ fontFamily: FONTS.mono, fontSize: 11, color: SR.ivoryDim, textAlign: 'right', marginTop: 4 }}>
                  14:31
                </div>
              </div>

              {/* Socio 1 Reply */}
              <div
                style={{
                  transform: `scale(${0.86 + 0.14 * reply1Enter}) translateY(${(1 - reply1Enter) * 14}px)`,
                  opacity: reply1Enter,
                  alignSelf: 'flex-end',
                  maxWidth: '88%',
                  backgroundColor: SR.waBubbleOut,
                  padding: '14px 16px',
                  borderRadius: '18px 4px 18px 18px',
                }}
              >
                <div style={{ fontFamily: FONTS.heading, fontSize: 20, color: SR.ivory, lineHeight: 1.3 }}>
                  Sì! È l&apos;ultima disponibile, te la blocco subito 👍
                </div>
                <div style={{ fontFamily: FONTS.mono, fontSize: 11, color: 'rgba(245,244,239,0.7)', textAlign: 'right', marginTop: 4 }}>
                  14:32 ✓✓
                </div>
              </div>

              {/* Calendar Card inside Phone */}
              <div
                style={{
                  marginTop: 'auto',
                  transform: `scale(${0.88 + 0.12 * carBadgeEnter})`,
                  opacity: carBadgeEnter,
                  backgroundColor: '#161C22',
                  borderRadius: 20,
                  padding: 16,
                  border: `1.5px solid ${SR.orangeBorder}`,
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 10 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <Calendar size={18} color={SR.orange} />
                    <span style={{ fontFamily: FONTS.mono, fontSize: 13, fontWeight: 700, color: SR.ivoryMuted }}>
                      CALENDAR LOCALE
                    </span>
                  </div>
                  <span style={{ fontFamily: FONTS.mono, fontSize: 12, color: SR.orange, fontWeight: 700 }}>
                    1 RIMASTA
                  </span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <div
                    style={{
                      width: 48,
                      height: 48,
                      borderRadius: 14,
                      backgroundColor: SR.orangeSoft,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <Car size={26} color={SR.orange} />
                  </div>
                  <div>
                    <div style={{ fontFamily: FONTS.heading, fontSize: 21, fontWeight: 800, color: SR.ivory }}>
                      Fiat Panda
                    </div>
                    <div style={{ fontFamily: FONTS.mono, fontSize: 13, color: SR.ivoryMuted }}>
                      Targa AB123CD · 15:00
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </PhoneMockup>
        </div>

        {/* RIGHT PHONE — NICOLA */}
        <div
          style={{
            transform: `translateX(${(1 - rightPhoneEnter) * 90}px)`,
            opacity: rightPhoneEnter,
          }}
        >
          <PhoneMockup
            partnerName="NICOLA"
            locationTag="Fuori sede · WhatsApp"
            accentColor={SR.orange}
            statusOnline={false}
            width={464}
            height={780}
          >
            <div style={{ padding: 18, display: 'flex', flexDirection: 'column', gap: 14, flex: 1 }}>
              {/* Incoming Client Bubble */}
              <div
                style={{
                  transform: `scale(${0.86 + 0.14 * msg2Enter}) translateY(${(1 - msg2Enter) * 14}px)`,
                  opacity: msg2Enter,
                  alignSelf: 'flex-start',
                  maxWidth: '88%',
                  backgroundColor: SR.waBubbleIn,
                  padding: '14px 16px',
                  borderRadius: '4px 18px 18px 18px',
                  border: '1px solid rgba(255,255,255,0.06)',
                }}
              >
                <div style={{ fontFamily: FONTS.mono, fontSize: 12, color: SR.orange, fontWeight: 700, marginBottom: 4 }}>
                  Cliente Giulia
                </div>
                <div style={{ fontFamily: FONTS.heading, fontSize: 20, color: SR.ivory, lineHeight: 1.3 }}>
                  Buongiorno Nicola! Mi serve una Panda oggi alle 15:00!
                </div>
                <div style={{ fontFamily: FONTS.mono, fontSize: 11, color: SR.ivoryDim, textAlign: 'right', marginTop: 4 }}>
                  14:31
                </div>
              </div>

              {/* Nicola Reply */}
              <div
                style={{
                  transform: `scale(${0.86 + 0.14 * reply2Enter}) translateY(${(1 - reply2Enter) * 14}px)`,
                  opacity: reply2Enter,
                  alignSelf: 'flex-end',
                  maxWidth: '88%',
                  backgroundColor: SR.waBubbleOut,
                  padding: '14px 16px',
                  borderRadius: '18px 4px 18px 18px',
                }}
              >
                <div style={{ fontFamily: FONTS.heading, fontSize: 20, color: SR.ivory, lineHeight: 1.3 }}>
                  Perfetto! Vedo 1 Panda libera, la segno ora su Calendar
                </div>
                <div style={{ fontFamily: FONTS.mono, fontSize: 11, color: 'rgba(245,244,239,0.7)', textAlign: 'right', marginTop: 4 }}>
                  14:32 ✓✓
                </div>
              </div>

              {/* Calendar Card inside Phone (Same car!) */}
              <div
                style={{
                  marginTop: 'auto',
                  transform: `scale(${0.88 + 0.12 * carBadgeEnter})`,
                  opacity: carBadgeEnter,
                  backgroundColor: '#161C22',
                  borderRadius: 20,
                  padding: 16,
                  border: `1.5px solid ${SR.orangeBorder}`,
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 10 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <Calendar size={18} color={SR.orange} />
                    <span style={{ fontFamily: FONTS.mono, fontSize: 13, fontWeight: 700, color: SR.ivoryMuted }}>
                      CALENDAR LOCALE
                    </span>
                  </div>
                  <span style={{ fontFamily: FONTS.mono, fontSize: 12, color: SR.orange, fontWeight: 700 }}>
                    1 RIMASTA
                  </span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <div
                    style={{
                      width: 48,
                      height: 48,
                      borderRadius: 14,
                      backgroundColor: SR.orangeSoft,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <Car size={26} color={SR.orange} />
                  </div>
                  <div>
                    <div style={{ fontFamily: FONTS.heading, fontSize: 21, fontWeight: 800, color: SR.ivory }}>
                      Fiat Panda
                    </div>
                    <div style={{ fontFamily: FONTS.mono, fontSize: 13, color: SR.ivoryMuted }}>
                      Targa AB123CD · 15:00
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </PhoneMockup>
        </div>
      </div>

      {/* Bottom Summary Strip */}
      <div
        style={{
          marginTop: 22,
          transform: `translateY(${(1 - footerEnter) * 24}px)`,
          opacity: footerEnter,
          backgroundColor: SR.surface,
          border: `1px solid ${SR.border}`,
          borderRadius: 20,
          padding: '16px 26px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <Users size={24} color={SR.orange} />
          <span style={{ fontFamily: FONTS.heading, fontSize: 24, fontWeight: 800, color: SR.ivory }}>
            2 soci · 2 telefoni
          </span>
        </div>
        <div
          style={{
            fontFamily: FONTS.mono,
            fontSize: 20,
            fontWeight: 800,
            color: SR.red,
            padding: '6px 14px',
            borderRadius: 12,
            backgroundColor: SR.redSoft,
          }}
        >
          1 SOLA AUTO
        </div>
      </div>
    </AbsoluteFill>
  );
};

/**
 * SCENE 2 (6s - 13s | frames 180-390)
 * Chaos: Both tap "CONFERMA" on "Fiat Panda — Ultima disponibile" at the exact same second -> RED OVERBOOKING FLASH!
 */
const Scene2Chaos: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const TAP_FRAME = 46;
  const CRASH_FRAME = 62;

  const isTapped = frame >= TAP_FRAME;
  const isCrashed = frame >= CRASH_FRAME;

  // Damped camera shake on collision
  const crashAge = Math.max(0, frame - CRASH_FRAME);
  const shakeAmp = isCrashed ? Math.exp(-crashAge * 0.14) * 22 : 0;
  const shakeX = Math.sin(crashAge * 1.9) * shakeAmp;
  const shakeY = Math.cos(crashAge * 2.3) * (shakeAmp * 0.6);

  // Red alarm flash pulse
  const flashOpacity = isCrashed
    ? Math.max(0, 0.42 * Math.exp(-crashAge * 0.11)) +
      0.12 * (0.5 + 0.5 * Math.sin(crashAge * 0.45))
    : 0;

  // Phones push inward to tap, then recoil slightly on crash
  const approach = spring({ frame: frame - 8, fps, config: SPRING_PRESETS.smooth });
  const recoil = isCrashed
    ? spring({ frame: crashAge, fps, config: SPRING_PRESETS.bouncy })
    : 0;

  const leftTilt = isCrashed ? -4.5 * recoil : 1.5 * approach;
  const rightTilt = isCrashed ? 4.5 * recoil : -1.5 * approach;
  const inwardShift = isCrashed ? 26 - 18 * recoil : 26 * approach;

  // Tap ripple progress
  const tapAge = Math.max(0, frame - TAP_FRAME);
  const tapRingScale = interpolate(tapAge, [0, 18], [0.4, 2.2], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const tapRingOpacity = interpolate(tapAge, [0, 18], [0.95, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const alarmBannerEnter = spring({
    frame: frame - CRASH_FRAME,
    fps,
    config: SPRING_PRESETS.bouncy,
  });

  const quoteEnter = spring({
    frame: frame - (CRASH_FRAME + 22),
    fps,
    config: SPRING_PRESETS.snappy,
  });

  // Live seconds ticking right before tap
  const secVal = Math.min(8, 6 + Math.floor(frame / 22));
  const clockDisplay = `14:32:0${secVal}`;

  const renderConfirmScreen = (partner: 'SOCIO 1' | 'NICOLA', client: string, accent: string) => {
    const btnScale = isTapped && tapAge < 10 ? 0.92 : 1;
    return (
      <div
        style={{
          flex: 1,
          padding: 18,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          backgroundColor: isCrashed ? '#1B0D0D' : '#101418',
        }}
      >
        {/* Timestamp pill */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 8,
            padding: '8px 14px',
            borderRadius: 12,
            backgroundColor: isCrashed ? 'rgba(239,68,68,0.22)' : 'rgba(255,255,255,0.06)',
          }}
        >
          <Clock size={16} color={isCrashed ? SR.red : SR.orange} />
          <span
            style={{
              fontFamily: FONTS.mono,
              fontSize: 16,
              fontWeight: 800,
              color: isCrashed ? SR.red : SR.ivory,
            }}
          >
            {clockDisplay} · STESSO MINUTO
          </span>
        </div>

        {/* Vehicle Booking Card */}
        <div
          style={{
            backgroundColor: '#191E24',
            borderRadius: 22,
            padding: 18,
            border: `2px solid ${isCrashed ? SR.red : accent}88`,
            display: 'flex',
            flexDirection: 'column',
            gap: 12,
          }}
        >
          <div
            style={{
              display: 'inline-flex',
              alignSelf: 'flex-start',
              padding: '5px 10px',
              borderRadius: 8,
              backgroundColor: SR.orangeSoft,
              fontFamily: FONTS.mono,
              fontSize: 12,
              fontWeight: 800,
              color: SR.orange,
            }}
          >
            ULTIMA DISPONIBILE
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <Car size={34} color={isCrashed ? SR.red : SR.ivory} />
            <div>
              <div style={{ fontFamily: FONTS.heading, fontSize: 25, fontWeight: 900, color: SR.ivory }}>
                Fiat Panda
              </div>
              <div style={{ fontFamily: FONTS.mono, fontSize: 13, color: SR.ivoryMuted }}>
                AB123CD · Oggi 15:00
              </div>
            </div>
          </div>
          <div
            style={{
              borderTop: '1px solid rgba(255,255,255,0.08)',
              paddingTop: 10,
              fontFamily: FONTS.heading,
              fontSize: 17,
              color: SR.ivoryMuted,
            }}
          >
            Cliente: <strong style={{ color: SR.ivory }}>{client}</strong>
          </div>
        </div>

        {/* CONFERMA Button with Tap Ripple */}
        <div style={{ position: 'relative' }}>
          <div
            style={{
              transform: `scale(${btnScale})`,
              backgroundColor: isCrashed ? SR.red : SR.green,
              borderRadius: 18,
              padding: '18px 16px',
              textAlign: 'center',
              fontFamily: FONTS.heading,
              fontSize: 22,
              fontWeight: 900,
              color: isCrashed ? SR.ivory : '#07140B',
              letterSpacing: '0.04em',
              boxShadow: isCrashed
                ? '0 0 28px rgba(239,68,68,0.65)'
                : '0 10px 24px rgba(34,197,94,0.35)',
            }}
          >
            {isCrashed ? '✕ CONFLITTO!' : isTapped ? 'CONFERMANDO...' : 'CONFERMA'}
          </div>

          {/* Animated Tap Ripple */}
          {isTapped && tapAge < 20 && (
            <div
              style={{
                position: 'absolute',
                left: '50%',
                top: '50%',
                width: 68,
                height: 68,
                marginLeft: -34,
                marginTop: -34,
                borderRadius: 99,
                border: `4px solid ${SR.ivory}`,
                transform: `scale(${tapRingScale})`,
                opacity: tapRingOpacity,
                pointerEvents: 'none',
              }}
            />
          )}
        </div>

        <div
          style={{
            textAlign: 'center',
            fontFamily: FONTS.mono,
            fontSize: 13,
            color: SR.ivoryDim,
          }}
        >
          {partner === 'SOCIO 1' ? 'Tap confermato da Socio 1' : 'Tap confermato da Nicola'}
        </div>
      </div>
    );
  };

  return (
    <AbsoluteFill
      style={{
        transform: `translate(${shakeX}px, ${shakeY}px)`,
      }}
    >
      {/* Red Overbooking Flash Overlay */}
      {isCrashed && (
        <AbsoluteFill
          style={{
            background: `radial-gradient(circle at 50% 44%, rgba(239,68,68,${flashOpacity}) 0%, rgba(11,10,7,0) 74%)`,
            pointerEvents: 'none',
          }}
        />
      )}

      <AbsoluteFill style={{ padding: '148px 44px 128px 44px', display: 'flex', flexDirection: 'column' }}>
        {/* Top Action Label / Alarm Banner */}
        <div style={{ minHeight: 165, display: 'flex', flexDirection: 'column', justifyContent: 'center', marginBottom: 12 }}>
          {!isCrashed ? (
            <div style={{ textAlign: 'center' }}>
              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 10,
                  padding: '8px 18px',
                  borderRadius: 99,
                  backgroundColor: SR.surfaceLight,
                  border: `1px solid ${SR.orangeBorder}`,
                  marginBottom: 14,
                }}
              >
                <Zap size={18} color={SR.orange} />
                <span style={{ fontFamily: FONTS.mono, fontSize: 16, fontWeight: 700, color: SR.orange }}>
                  STESSO MINUTO · STESSA AUTO
                </span>
              </div>
              <div
                style={{
                  fontFamily: FONTS.heading,
                  fontSize: 44,
                  fontWeight: 900,
                  color: SR.ivory,
                  lineHeight: 1.15,
                }}
              >
                Entrambi premono <span style={{ color: SR.green }}>CONFERMA</span>...
              </div>
            </div>
          ) : (
            <div
              style={{
                transform: `scale(${0.75 + 0.25 * alarmBannerEnter})`,
                opacity: alarmBannerEnter,
                backgroundColor: SR.red,
                borderRadius: 26,
                padding: '22px 28px',
                boxShadow: '0 20px 60px rgba(239, 68, 68, 0.55)',
                border: '2px solid rgba(255,255,255,0.35)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 18,
              }}
            >
              <AlertTriangle size={50} color={SR.ivory} strokeWidth={2.6} />
              <div>
                <div
                  style={{
                    fontFamily: FONTS.heading,
                    fontSize: 54,
                    fontWeight: 900,
                    color: SR.ivory,
                    letterSpacing: '0.03em',
                    lineHeight: 1,
                  }}
                >
                  OVERBOOKING!
                </div>
                <div
                  style={{
                    fontFamily: FONTS.mono,
                    fontSize: 18,
                    fontWeight: 800,
                    color: 'rgba(255,255,255,0.92)',
                    marginTop: 6,
                  }}
                >
                  2 CLIENTI CONFERMATI · 1 SOLA FIAT PANDA
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Dual Phones Clashing */}
        <div
          style={{
            flex: 1,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            position: 'relative',
          }}
        >
          {/* Left Phone */}
          <div
            style={{
              transform: `translateX(${inwardShift}px) rotate(${leftTilt}deg)`,
            }}
          >
            <PhoneMockup
              partnerName="SOCIO 1"
              locationTag="Prenotazione #1"
              accentColor="#38BDF8"
              statusOnline={false}
              timeStr="14:32"
              width={452}
              height={730}
              highlightBorder={isCrashed ? SR.red : undefined}
            >
              {renderConfirmScreen('SOCIO 1', 'Marco R.', '#38BDF8')}
            </PhoneMockup>
          </div>

          {/* Collision Spark SVG */}
          {isCrashed && (
            <div
              style={{
                position: 'absolute',
                left: '50%',
                top: '48%',
                transform: `translate(-50%, -50%) scale(${0.7 + 0.45 * alarmBannerEnter})`,
                zIndex: 20,
                pointerEvents: 'none',
              }}
            >
              <svg width="160" height="160" viewBox="0 0 160 160">
                <polygon
                  points="80,8 96,54 146,38 112,78 152,114 98,108 86,154 66,108 12,120 48,80 14,42 64,54"
                  fill={SR.red}
                  stroke={SR.ivory}
                  strokeWidth="5"
                />
                <text
                  x="80"
                  y="90"
                  textAnchor="middle"
                  fill={SR.ivory}
                  fontSize="34"
                  fontWeight="900"
                  fontFamily={FONTS.heading}
                >
                  !
                </text>
              </svg>
            </div>
          )}

          {/* Right Phone */}
          <div
            style={{
              transform: `translateX(${-inwardShift}px) rotate(${rightTilt}deg)`,
            }}
          >
            <PhoneMockup
              partnerName="NICOLA"
              locationTag="Prenotazione #2"
              accentColor={SR.orange}
              statusOnline={false}
              timeStr="14:32"
              width={452}
              height={730}
              highlightBorder={isCrashed ? SR.red : undefined}
            >
              {renderConfirmScreen('NICOLA', 'Giulia M.', SR.orange)}
            </PhoneMockup>
          </div>
        </div>

        {/* Real Client Quote Card */}
        <div
          style={{
            marginTop: 22,
            transform: `translateY(${(1 - quoteEnter) * 40}px) scale(${0.92 + 0.08 * quoteEnter})`,
            opacity: quoteEnter,
            backgroundColor: SR.surface,
            border: `2px solid ${SR.red}66`,
            borderRadius: 26,
            padding: '26px 30px',
            boxShadow: '0 20px 50px rgba(0,0,0,0.65)',
          }}
        >
          <div
            style={{
              fontFamily: FONTS.heading,
              fontSize: 38,
              fontWeight: 900,
              color: SR.ivory,
              lineHeight: 1.2,
            }}
          >
            «E poi uscivamo pazzi a trovare un&apos;altra auto 😅»
          </div>
          <div
            style={{
              marginTop: 10,
              fontFamily: FONTS.mono,
              fontSize: 16,
              fontWeight: 700,
              color: SR.orange,
            }}
          >
            — NICOLA · TITOLARE NOLEGGIO AUTO
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/**
 * SCENE 3 (13s - 20s | frames 390-600)
 * Objections: Overpriced software (€€€/mese crossed out) + Fear of changing habits & losing clients.
 */
const Scene3Objections: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleEnter = spring({ frame, fps, config: SPRING_PRESETS.snappy });
  const card1Enter = spring({ frame: frame - 14, fps, config: SPRING_PRESETS.smooth });
  const slashProgress = interpolate(frame, [38, 62], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const stampEnter = spring({ frame: frame - 58, fps, config: SPRING_PRESETS.bouncy });
  const card2Enter = spring({ frame: frame - 82, fps, config: SPRING_PRESETS.smooth });
  const chip1 = spring({ frame: frame - 110, fps, config: SPRING_PRESETS.snappy });
  const chip2 = spring({ frame: frame - 124, fps, config: SPRING_PRESETS.snappy });
  const chip3 = spring({ frame: frame - 138, fps, config: SPRING_PRESETS.snappy });

  return (
    <AbsoluteFill style={{ padding: '160px 52px 136px 52px', display: 'flex', flexDirection: 'column', gap: 32 }}>
      {/* Header */}
      <div
        style={{
          transform: `translateY(${(1 - titleEnter) * -26}px)`,
          opacity: titleEnter,
        }}
      >
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 10,
            padding: '8px 18px',
            borderRadius: 99,
            backgroundColor: SR.surfaceLight,
            border: `1px solid ${SR.border}`,
            marginBottom: 14,
          }}
        >
          <ShieldAlert size={18} color={SR.orange} />
          <span style={{ fontFamily: FONTS.mono, fontSize: 16, fontWeight: 700, color: SR.ivoryMuted }}>
            I DUBBI PRIMA DI INIZIARE
          </span>
        </div>
        <div
          style={{
            fontFamily: FONTS.heading,
            fontSize: 52,
            fontWeight: 900,
            color: SR.ivory,
            lineHeight: 1.1,
            letterSpacing: '-0.02em',
          }}
        >
          Perché rimandavamo il cambio?
        </div>
      </div>

      {/* OBJECTION CARD 1: Overpriced Competitors */}
      <div
        style={{
          transform: `translateY(${(1 - card1Enter) * 44}px) scale(${0.95 + 0.05 * card1Enter})`,
          opacity: card1Enter,
          backgroundColor: SR.surface,
          borderRadius: 32,
          padding: '34px 36px',
          border: `2px solid ${SR.border}`,
          position: 'relative',
          overflow: 'hidden',
          boxShadow: '0 24px 60px rgba(0,0,0,0.55)',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 22 }}>
          <span
            style={{
              fontFamily: FONTS.mono,
              fontSize: 18,
              fontWeight: 800,
              color: SR.ivoryDim,
              letterSpacing: '0.08em',
            }}
          >
            01 · ALTRI GESTIONALI
          </span>
          <div
            style={{
              transform: `scale(${0.7 + 0.3 * stampEnter}) rotate(-4deg)`,
              opacity: stampEnter,
              padding: '8px 16px',
              borderRadius: 12,
              backgroundColor: SR.redSoft,
              border: `2px solid ${SR.red}`,
              fontFamily: FONTS.mono,
              fontSize: 16,
              fontWeight: 900,
              color: SR.red,
            }}
          >
            FUORI BUDGET
          </div>
        </div>

        {/* Big Crossed-out €€€/mese */}
        <div
          style={{
            position: 'relative',
            display: 'inline-flex',
            alignItems: 'baseline',
            gap: 10,
            marginBottom: 22,
          }}
        >
          <span
            style={{
              fontFamily: FONTS.heading,
              fontSize: 96,
              fontWeight: 900,
              color: SR.ivoryMuted,
              letterSpacing: '-0.03em',
              lineHeight: 1,
            }}
          >
            €€€
          </span>
          <span
            style={{
              fontFamily: FONTS.mono,
              fontSize: 34,
              fontWeight: 700,
              color: SR.ivoryDim,
            }}
          >
            / mese
          </span>

          {/* Animated Red Diagonal Strikethrough SVG */}
          <svg
            width="380"
            height="120"
            viewBox="0 0 380 120"
            style={{
              position: 'absolute',
              left: -18,
              top: -8,
              pointerEvents: 'none',
            }}
          >
            <line
              x1="12"
              y1="96"
              x2="356"
              y2="22"
              stroke={SR.red}
              strokeWidth="12"
              strokeLinecap="round"
              strokeDasharray="360"
              strokeDashoffset={360 * (1 - slashProgress)}
            />
          </svg>
        </div>

        <div
          style={{
            fontFamily: FONTS.heading,
            fontSize: 36,
            fontWeight: 800,
            color: SR.ivory,
            lineHeight: 1.25,
          }}
        >
          «Altri gestionali? <span style={{ color: SR.red }}>Costi eccessivi.</span>»
        </div>
      </div>

      {/* OBJECTION CARD 2: Fear of Changing Habits */}
      <div
        style={{
          flex: 1,
          transform: `translateY(${(1 - card2Enter) * 52}px) scale(${0.95 + 0.05 * card2Enter})`,
          opacity: card2Enter,
          backgroundColor: SR.surface,
          borderRadius: 32,
          padding: '34px 36px',
          border: `2px solid ${SR.orangeBorder}`,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          boxShadow: '0 24px 60px rgba(0,0,0,0.55)',
        }}
      >
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 20 }}>
            <div
              style={{
                width: 48,
                height: 48,
                borderRadius: 14,
                backgroundColor: SR.orangeSoft,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Users size={26} color={SR.orange} />
            </div>
            <span
              style={{
                fontFamily: FONTS.mono,
                fontSize: 18,
                fontWeight: 800,
                color: SR.orange,
                letterSpacing: '0.06em',
              }}
            >
              02 · LA PAURA PIÙ GRANDE
            </span>
          </div>

          <div
            style={{
              fontFamily: FONTS.heading,
              fontSize: 40,
              fontWeight: 900,
              color: SR.ivory,
              lineHeight: 1.22,
            }}
          >
            «E la mia paura più grande era{' '}
            <span style={{ color: SR.orange }}>cambiare abitudini</span> e{' '}
            <span style={{ color: SR.orange }}>perdere i clienti</span>.»
          </div>
        </div>

        {/* Worries Chips */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 14, marginTop: 22 }}>
          {[
            { text: 'Paura di cambiare abitudini', p: chip1 },
            { text: 'Tempi di adattamento', p: chip2 },
            { text: 'Perdere i clienti abituali', p: chip3 },
          ].map((item) => (
            <div
              key={item.text}
              style={{
                transform: `scale(${0.84 + 0.16 * item.p})`,
                opacity: item.p,
                padding: '12px 20px',
                borderRadius: 14,
                backgroundColor: SR.surfaceLight,
                border: `1px solid ${SR.border}`,
                fontFamily: FONTS.mono,
                fontSize: 17,
                fontWeight: 700,
                color: SR.ivoryMuted,
              }}
            >
              ? {item.text}
            </div>
          ))}
        </div>
      </div>
    </AbsoluteFill>
  );
};

/**
 * SCENE 4 (20s - 28s | frames 600-840)
 * Turning Point: Both phones snap together into ONE unified SoftwaRent live calendar
 * (Prenotazioni + Pianificazione synced in real time, green SINCRONIZZATO ✓).
 */
const Scene4TurningPoint: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const SNAP_FRAME = 32;
  const isMerged = frame >= SNAP_FRAME;

  // Phase A (0 -> 32): Two phones slide together to merge
  const mergeSlide = spring({ frame, fps, config: SPRING_PRESETS.snappy });
  const preMergeOpacity = interpolate(frame, [24, 34], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Phase B (32 -> 240): Unified SoftwaRent Dashboard blooms cleanly
  const dashEnter = spring({
    frame: frame - SNAP_FRAME,
    fps,
    config: SPRING_PRESETS.smooth,
  });

  const quoteEnter = spring({ frame: frame - 6, fps, config: SPRING_PRESETS.snappy });
  const row1Enter = spring({ frame: frame - 52, fps, config: SPRING_PRESETS.snappy });
  const row2Enter = spring({ frame: frame - 74, fps, config: SPRING_PRESETS.snappy });
  const row3Enter = spring({ frame: frame - 96, fps, config: SPRING_PRESETS.snappy });

  // Live sync update event on Row 2 at local frame 128
  const liveBookDone = frame >= 128;
  const liveBookSpring = spring({ frame: frame - 128, fps, config: SPRING_PRESETS.bouncy });

  const syncPulse = 0.7 + 0.3 * Math.sin(frame * 0.22);
  const bottomStripEnter = spring({ frame: frame - 140, fps, config: SPRING_PRESETS.snappy });

  return (
    <AbsoluteFill style={{ padding: '146px 46px 124px 46px', display: 'flex', flexDirection: 'column' }}>
      {/* Top Quote */}
      <div
        style={{
          transform: `translateY(${(1 - quoteEnter) * -24}px)`,
          opacity: quoteEnter,
          marginBottom: 24,
        }}
      >
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 10,
            padding: '8px 18px',
            borderRadius: 99,
            backgroundColor: SR.greenSoft,
            border: `1px solid ${SR.green}66`,
            marginBottom: 14,
          }}
        >
          <Sparkles size={18} color={SR.green} />
          <span style={{ fontFamily: FONTS.mono, fontSize: 16, fontWeight: 800, color: SR.green }}>
            LA SVOLTA CON SOFTWARENT
          </span>
        </div>

        <div
          style={{
            fontFamily: FONTS.heading,
            fontSize: 40,
            fontWeight: 900,
            color: SR.ivory,
            lineHeight: 1.18,
            letterSpacing: '-0.02em',
          }}
        >
          «Ragazzi giovani, <span style={{ color: SR.orange }}>costo accessibile</span>,{' '}
          <span style={{ color: SR.green }}>passaggio fantastico</span> e più semplice del previsto.»
        </div>
      </div>

      {/* Center Stage: Merge Animation -> Unified SoftwaRent Live Dashboard */}
      <div style={{ flex: 1, position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        {/* Pre-Merge Sliding Dual Phone Silhouettes */}
        {preMergeOpacity > 0.01 && (
          <div
            style={{
              position: 'absolute',
              inset: 0,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              opacity: preMergeOpacity,
              pointerEvents: 'none',
            }}
          >
            <div
              style={{
                width: 340,
                height: 620,
                borderRadius: 42,
                backgroundColor: SR.surfaceLight,
                border: `3px solid #38BDF8`,
                transform: `translateX(${interpolate(mergeSlide, [0, 1], [-220, 40])}px)`,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 14,
              }}
            >
              <Smartphone size={52} color="#38BDF8" />
              <span style={{ fontFamily: FONTS.heading, fontSize: 28, fontWeight: 900, color: SR.ivory }}>
                SOCIO 1
              </span>
            </div>
            <div
              style={{
                width: 340,
                height: 620,
                borderRadius: 42,
                backgroundColor: SR.surfaceLight,
                border: `3px solid ${SR.orange}`,
                transform: `translateX(${interpolate(mergeSlide, [0, 1], [220, -40])}px)`,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 14,
              }}
            >
              <Smartphone size={52} color={SR.orange} />
              <span style={{ fontFamily: FONTS.heading, fontSize: 28, fontWeight: 900, color: SR.ivory }}>
                NICOLA
              </span>
            </div>
          </div>
        )}

        {/* Unified SoftwaRent Live Calendar Frame */}
        {isMerged && (
          <div
            style={{
              width: '100%',
              height: '100%',
              transform: `scale(${0.86 + 0.14 * dashEnter})`,
              opacity: dashEnter,
              borderRadius: 36,
              backgroundColor: '#13120E',
              border: `2.5px solid ${SR.green}88`,
              boxShadow: `0 28px 80px rgba(0,0,0,0.72), 0 0 44px rgba(34,197,94,0.18)`,
              display: 'flex',
              flexDirection: 'column',
              overflow: 'hidden',
            }}
          >
            {/* App Top Bar */}
            <div
              style={{
                padding: '22px 28px',
                backgroundColor: '#1B1812',
                borderBottom: `1px solid ${SR.border}`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <div
                  style={{
                    width: 42,
                    height: 42,
                    borderRadius: 12,
                    backgroundColor: SR.orange,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <Car size={24} color={SR.bg} strokeWidth={2.5} />
                </div>
                <div>
                  <div style={{ fontFamily: FONTS.heading, fontSize: 26, fontWeight: 900, color: SR.ivory }}>
                    Softwa<span style={{ color: SR.orange }}>Rent</span>
                  </div>
                  <div style={{ fontFamily: FONTS.mono, fontSize: 13, color: SR.ivoryMuted }}>
                    2/2 Soci connessi in tempo reale
                  </div>
                </div>
              </div>

              {/* Green SINCRONIZZATO ✓ Pill */}
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 8,
                  padding: '10px 18px',
                  borderRadius: 99,
                  backgroundColor: SR.greenSoft,
                  border: `1.5px solid ${SR.green}`,
                  boxShadow: `0 0 22px rgba(34,197,94,${0.32 * syncPulse})`,
                }}
              >
                <CheckCircle2 size={20} color={SR.green} />
                <span
                  style={{
                    fontFamily: FONTS.mono,
                    fontSize: 16,
                    fontWeight: 900,
                    color: SR.green,
                  }}
                >
                  SINCRONIZZATO ✓
                </span>
              </div>
            </div>

            {/* Unified Tabs: Prenotazioni + Pianificazione */}
            <div
              style={{
                padding: '16px 28px',
                display: 'flex',
                gap: 14,
                borderBottom: `1px solid ${SR.border}`,
                backgroundColor: '#15130E',
              }}
            >
              <div
                style={{
                  flex: 1,
                  padding: '14px 18px',
                  borderRadius: 16,
                  backgroundColor: SR.orangeSoft,
                  border: `1.5px solid ${SR.orange}`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 10,
                }}
              >
                <Calendar size={20} color={SR.orange} />
                <span style={{ fontFamily: FONTS.heading, fontSize: 21, fontWeight: 800, color: SR.ivory }}>
                  Prenotazioni
                </span>
              </div>
              <div
                style={{
                  flex: 1,
                  padding: '14px 18px',
                  borderRadius: 16,
                  backgroundColor: SR.greenSoft,
                  border: `1.5px solid ${SR.green}`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 10,
                }}
              >
                <Layers size={20} color={SR.green} />
                <span style={{ fontFamily: FONTS.heading, fontSize: 21, fontWeight: 800, color: SR.ivory }}>
                  Pianificazione
                </span>
              </div>
            </div>

            {/* Live Fleet Rows */}
            <div style={{ flex: 1, padding: '22px 28px', display: 'flex', flexDirection: 'column', gap: 18 }}>
              {/* Row 1: Fiat Panda */}
              <div
                style={{
                  transform: `translateY(${(1 - row1Enter) * 24}px)`,
                  opacity: row1Enter,
                  backgroundColor: '#1D1A13',
                  borderRadius: 22,
                  padding: '20px 22px',
                  border: `1.5px solid ${SR.green}66`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                  <div
                    style={{
                      width: 54,
                      height: 54,
                      borderRadius: 16,
                      backgroundColor: SR.greenSoft,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <Car size={28} color={SR.green} />
                  </div>
                  <div>
                    <div style={{ fontFamily: FONTS.heading, fontSize: 25, fontWeight: 900, color: SR.ivory }}>
                      Fiat Panda · AB123CD
                    </div>
                    <div style={{ fontFamily: FONTS.mono, fontSize: 15, color: SR.ivoryMuted, marginTop: 3 }}>
                      15:00 · Cliente Marco · Inserita da Socio 1
                    </div>
                  </div>
                </div>
                <div
                  style={{
                    padding: '8px 14px',
                    borderRadius: 12,
                    backgroundColor: SR.green,
                    color: '#06150B',
                    fontFamily: FONTS.mono,
                    fontSize: 14,
                    fontWeight: 900,
                  }}
                >
                  BLOCCATA ✓
                </div>
              </div>

              {/* Row 2: Fiat 500 — Flips live to synced! */}
              <div
                style={{
                  transform: `translateY(${(1 - row2Enter) * 24}px) scale(${liveBookDone ? 1 + 0.025 * (1 - Math.abs(liveBookSpring - 0.5) * 2) : 1})`,
                  opacity: row2Enter,
                  backgroundColor: liveBookDone ? '#19241B' : '#1D1A13',
                  borderRadius: 22,
                  padding: '20px 22px',
                  border: `1.5px solid ${liveBookDone ? SR.green : SR.orangeBorder}`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                  <div
                    style={{
                      width: 54,
                      height: 54,
                      borderRadius: 16,
                      backgroundColor: liveBookDone ? SR.greenSoft : SR.orangeSoft,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <Car size={28} color={liveBookDone ? SR.green : SR.orange} />
                  </div>
                  <div>
                    <div style={{ fontFamily: FONTS.heading, fontSize: 25, fontWeight: 900, color: SR.ivory }}>
                      Fiat 500 · CD456EF
                    </div>
                    <div style={{ fontFamily: FONTS.mono, fontSize: 15, color: SR.ivoryMuted, marginTop: 3 }}>
                      {liveBookDone
                        ? '15:00 · Cliente Giulia · Sync su Nicola 0.1s'
                        : 'Disponibile · Alternativa immediata'}
                    </div>
                  </div>
                </div>
                <div
                  style={{
                    padding: '8px 14px',
                    borderRadius: 12,
                    backgroundColor: liveBookDone ? SR.green : SR.orangeSoft,
                    color: liveBookDone ? '#06150B' : SR.orange,
                    fontFamily: FONTS.mono,
                    fontSize: 14,
                    fontWeight: 900,
                  }}
                >
                  {liveBookDone ? 'SYNC LIVE ✓' : 'LIBERA'}
                </div>
              </div>

              {/* Row 3: Jeep Renegade */}
              <div
                style={{
                  transform: `translateY(${(1 - row3Enter) * 24}px)`,
                  opacity: row3Enter,
                  backgroundColor: '#1D1A13',
                  borderRadius: 22,
                  padding: '20px 22px',
                  border: `1px solid ${SR.border}`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                  <div
                    style={{
                      width: 54,
                      height: 54,
                      borderRadius: 16,
                      backgroundColor: 'rgba(245,244,239,0.08)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <Car size={28} color={SR.ivory} />
                  </div>
                  <div>
                    <div style={{ fontFamily: FONTS.heading, fontSize: 25, fontWeight: 900, color: SR.ivory }}>
                      Jeep Renegade · EF789GH
                    </div>
                    <div style={{ fontFamily: FONTS.mono, fontSize: 15, color: SR.ivoryMuted, marginTop: 3 }}>
                      17:30 · Consegna Aeroporto · Confermata
                    </div>
                  </div>
                </div>
                <div
                  style={{
                    padding: '8px 14px',
                    borderRadius: 12,
                    backgroundColor: 'rgba(245,244,239,0.1)',
                    color: SR.ivory,
                    fontFamily: FONTS.mono,
                    fontSize: 14,
                    fontWeight: 800,
                  }}
                >
                  PIANIFICATA
                </div>
              </div>
            </div>

            {/* Dual Partner Live Sync Bar */}
            <div
              style={{
                padding: '18px 28px',
                backgroundColor: '#101B14',
                borderTop: `1px solid ${SR.green}44`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <Check size={20} color={SR.green} strokeWidth={3} />
                <span style={{ fontFamily: FONTS.mono, fontSize: 16, fontWeight: 800, color: SR.ivory }}>
                  Socio 1: Aggiornato
                </span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: SR.green }}>
                <RefreshCw size={18} color={SR.green} />
                <span style={{ fontFamily: FONTS.mono, fontSize: 14, fontWeight: 800 }}>TEMPO REALE</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <Check size={20} color={SR.green} strokeWidth={3} />
                <span style={{ fontFamily: FONTS.mono, fontSize: 16, fontWeight: 800, color: SR.ivory }}>
                  Nicola: Aggiornato
                </span>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Bottom Zero Overbooking Pill */}
      <div
        style={{
          marginTop: 20,
          transform: `translateY(${(1 - bottomStripEnter) * 20}px)`,
          opacity: bottomStripEnter,
          backgroundColor: SR.greenSoft,
          border: `1.5px solid ${SR.green}66`,
          borderRadius: 20,
          padding: '16px 26px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 14,
        }}
      >
        <CheckCircle2 size={24} color={SR.green} />
        <span style={{ fontFamily: FONTS.mono, fontSize: 20, fontWeight: 900, color: SR.green }}>
          0 OVERBOOKING · 100% PIANIFICAZIONE SINCRONIZZATA
        </span>
      </div>
    </AbsoluteFill>
  );
};

/**
 * SCENE 5 (28s - 35s | frames 840-1050)
 * Killer Quote & CTA:
 * "Se oggi dovessi cambiare sarei spaesato. Ti crea quello che tu pensi e vuoi."
 * + SoftwaRent CTA ("Scrivici per una consulenza gratuita").
 */
const Scene5KillerQuoteCTA: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardEnter = spring({ frame, fps, config: SPRING_PRESETS.smooth });
  const leadQuoteEnter = spring({ frame: frame - 12, fps, config: SPRING_PRESETS.snappy });
  const killerQuoteEnter = spring({ frame: frame - 46, fps, config: SPRING_PRESETS.bouncy });
  const ctaEnter = spring({ frame: frame - 82, fps, config: SPRING_PRESETS.snappy });

  const ctaPulse = 1 + 0.025 * Math.sin(Math.max(0, frame - 90) * 0.16);

  return (
    <AbsoluteFill
      style={{
        padding: '168px 52px 132px 52px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
      }}
    >
      {/* Big Editorial Testimonial Card */}
      <div
        style={{
          transform: `scale(${0.92 + 0.08 * cardEnter}) translateY(${(1 - cardEnter) * 32}px)`,
          opacity: cardEnter,
          backgroundColor: SR.surface,
          borderRadius: 38,
          padding: '44px 42px',
          border: `2px solid ${SR.orangeBorder}`,
          boxShadow: '0 32px 90px rgba(0,0,0,0.72), 0 0 60px rgba(255,90,31,0.14)',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        {/* Top 5 Stars & Quote Icon */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 32 }}>
          <div style={{ display: 'flex', gap: 8 }}>
            {[0, 1, 2, 3, 4].map((i) => (
              <Star key={i} size={30} color={SR.orange} fill={SR.orange} />
            ))}
          </div>
          <Quote size={54} color={SR.orangeSoft} strokeWidth={2.5} />
        </div>

        {/* Lead-in Quote */}
        <div
          style={{
            transform: `translateY(${(1 - leadQuoteEnter) * 20}px)`,
            opacity: leadQuoteEnter,
            fontFamily: FONTS.heading,
            fontSize: 38,
            fontWeight: 700,
            color: SR.ivoryMuted,
            lineHeight: 1.28,
            marginBottom: 30,
          }}
        >
          «Se oggi dovessi cambiare sarei spaesato.
        </div>

        {/* Killer Quote Highlighted */}
        <div
          style={{
            transform: `scale(${0.92 + 0.08 * killerQuoteEnter}) translateY(${(1 - killerQuoteEnter) * 18}px)`,
            opacity: killerQuoteEnter,
            borderLeft: `6px solid ${SR.orange}`,
            paddingLeft: 26,
            marginBottom: 36,
          }}
        >
          <div
            style={{
              fontFamily: FONTS.heading,
              fontSize: 58,
              fontWeight: 900,
              color: SR.ivory,
              lineHeight: 1.12,
              letterSpacing: '-0.02em',
            }}
          >
            Ti crea quello che{' '}
            <span style={{ color: SR.orange }}>tu pensi e vuoi</span>.»
          </div>
        </div>

        {/* Verified Client Attribution */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            borderTop: `1px solid ${SR.border}`,
            paddingTop: 24,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
            <div
              style={{
                width: 56,
                height: 56,
                borderRadius: 28,
                backgroundColor: SR.orangeSoft,
                border: `2px solid ${SR.orange}`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontFamily: FONTS.heading,
                fontSize: 26,
                fontWeight: 900,
                color: SR.orange,
              }}
            >
              N
            </div>
            <div>
              <div style={{ fontFamily: FONTS.heading, fontSize: 26, fontWeight: 900, color: SR.ivory }}>
                Nicola &amp; Socio
              </div>
              <div style={{ fontFamily: FONTS.mono, fontSize: 15, color: SR.ivoryMuted }}>
                Autonoleggio · Cliente SoftwaRent
              </div>
            </div>
          </div>

          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 8,
              padding: '10px 16px',
              borderRadius: 99,
              backgroundColor: SR.greenSoft,
              border: `1px solid ${SR.green}66`,
              fontFamily: FONTS.mono,
              fontSize: 14,
              fontWeight: 800,
              color: SR.green,
            }}
          >
            <CheckCircle2 size={18} color={SR.green} />
            INTERVISTA REALE
          </div>
        </div>
      </div>

      {/* Brand Lockup & CTA */}
      <div
        style={{
          transform: `translateY(${(1 - ctaEnter) * 44}px)`,
          opacity: ctaEnter,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 22,
        }}
      >
        {/* Brand Wordmark */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          <div
            style={{
              width: 52,
              height: 52,
              borderRadius: 16,
              backgroundColor: SR.orange,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 10px 30px rgba(255,90,31,0.45)',
            }}
          >
            <Car size={30} color={SR.bg} strokeWidth={2.6} />
          </div>
          <div
            style={{
              fontFamily: FONTS.heading,
              fontSize: 52,
              fontWeight: 900,
              color: SR.ivory,
              letterSpacing: '-0.03em',
            }}
          >
            Softwa<span style={{ color: SR.orange }}>Rent</span>
          </div>
        </div>

        {/* Glowing CTA Pill */}
        <div
          style={{
            width: '100%',
            transform: `scale(${ctaPulse})`,
            background: `linear-gradient(135deg, ${SR.orange} 0%, #FF773D 100%)`,
            borderRadius: 28,
            padding: '28px 34px',
            boxShadow: '0 18px 54px rgba(255, 90, 31, 0.52)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 16,
          }}
        >
          <span
            style={{
              fontFamily: FONTS.heading,
              fontSize: 34,
              fontWeight: 900,
              color: SR.bg,
              letterSpacing: '-0.01em',
            }}
          >
            Scrivici per una consulenza gratuita
          </span>
          <ArrowRight size={34} color={SR.bg} strokeWidth={3} />
        </div>

        <div
          style={{
            fontFamily: FONTS.mono,
            fontSize: 17,
            fontWeight: 700,
            color: SR.ivoryMuted,
            letterSpacing: '0.04em',
          }}
        >
          ZERO OVERBOOKING · SYNC IN TEMPO REALE · PASSAGGIO SEMPLICE
        </div>
      </div>
    </AbsoluteFill>
  );
};

/**
 * Main Composition: SoftwaRentTestimonianza2
 * 35 seconds (1050 frames @ 30fps), 1080x1920 vertical.
 */
export const SoftwaRentTestimonianza2: React.FC = () => {
  const frame = useCurrentFrame();

  const activeSceneIndex = SCENES.findIndex(
    (s) => frame >= s.start && frame < s.start + s.duration
  );
  const currentScene = SCENES[activeSceneIndex >= 0 ? activeSceneIndex : SCENES.length - 1];

  // Dynamic ambient radial glow color matching narrative mood
  const glowColor =
    activeSceneIndex === 1
      ? 'rgba(239, 68, 68, 0.16)'
      : activeSceneIndex === 3
        ? 'rgba(34, 197, 94, 0.16)'
        : 'rgba(255, 90, 31, 0.14)';

  return (
    <AbsoluteFill style={{ backgroundColor: SR.bg, overflow: 'hidden' }}>
      {/* Subtle Architectural Dot-Grid + Mood Ambient Glow */}
      <AbsoluteFill
        style={{
          backgroundImage: `radial-gradient(${glowColor} 0%, rgba(11,10,7,0) 64%), radial-gradient(rgba(245,244,239,0.06) 1.5px, transparent 1.5px)`,
          backgroundSize: '100% 100%, 34px 34px',
        }}
      />

      {/* Persistent Top Story Bar */}
      <div
        style={{
          position: 'absolute',
          top: 56,
          left: 48,
          right: 48,
          zIndex: 50,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 10,
            padding: '10px 18px',
            borderRadius: 99,
            backgroundColor: 'rgba(21, 19, 14, 0.9)',
            border: `1px solid ${SR.border}`,
          }}
        >
          <span
            style={{
              width: 10,
              height: 10,
              borderRadius: 5,
              backgroundColor: currentScene.color,
              boxShadow: `0 0 12px ${currentScene.color}`,
            }}
          />
          <span
            style={{
              fontFamily: FONTS.mono,
              fontSize: 15,
              fontWeight: 800,
              color: SR.ivory,
              letterSpacing: '0.06em',
            }}
          >
            STORIA REALE #2 · NICOLA &amp; SOCIO
          </span>
        </div>

        <div
          style={{
            padding: '10px 16px',
            borderRadius: 99,
            backgroundColor: `${currentScene.color}22`,
            border: `1.5px solid ${currentScene.color}88`,
            fontFamily: FONTS.mono,
            fontSize: 14,
            fontWeight: 900,
            color: currentScene.color,
            letterSpacing: '0.06em',
          }}
        >
          {currentScene.label}
        </div>
      </div>

      {/* 5 Narrative Scenes */}
      <Sequence from={0} durationInFrames={180}>
        <Scene1Hook />
      </Sequence>

      <Sequence from={180} durationInFrames={210}>
        <Scene2Chaos />
      </Sequence>

      <Sequence from={390} durationInFrames={210}>
        <Scene3Objections />
      </Sequence>

      <Sequence from={600} durationInFrames={240}>
        <Scene4TurningPoint />
      </Sequence>

      <Sequence from={840} durationInFrames={210}>
        <Scene5KillerQuoteCTA />
      </Sequence>

      {/* Persistent 5-Segment Progress Bar */}
      <div
        style={{
          position: 'absolute',
          bottom: 58,
          left: 48,
          right: 48,
          zIndex: 50,
          display: 'flex',
          gap: 10,
        }}
      >
        {SCENES.map((s, idx) => {
          const fill = interpolate(frame, [s.start, s.start + s.duration], [0, 100], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          });
          return (
            <div
              key={s.label}
              style={{
                flex: 1,
                height: 7,
                borderRadius: 99,
                backgroundColor: 'rgba(245, 244, 239, 0.14)',
                overflow: 'hidden',
              }}
            >
              <div
                style={{
                  width: `${fill}%`,
                  height: '100%',
                  borderRadius: 99,
                  backgroundColor: idx === 1 ? SR.red : idx === 3 ? SR.green : SR.orange,
                }}
              />
            </div>
          );
        })}
      </div>

      {/* Synced Procedural SFX (0 credits, local WAV files in public/testimonianza2/) */}
      <Sequence from={26} durationInFrames={15}>
        <Audio src={staticFile('testimonianza2/sfx_msg_pop.wav')} volume={0.45} />
      </Sequence>
      <Sequence from={42} durationInFrames={15}>
        <Audio src={staticFile('testimonianza2/sfx_msg_pop.wav')} volume={0.45} />
      </Sequence>
      <Sequence from={64} durationInFrames={15}>
        <Audio src={staticFile('testimonianza2/sfx_msg_pop.wav')} volume={0.4} />
      </Sequence>
      <Sequence from={78} durationInFrames={15}>
        <Audio src={staticFile('testimonianza2/sfx_msg_pop.wav')} volume={0.4} />
      </Sequence>

      {/* Scene 2 transition, dual tap & overbooking alarm */}
      <Sequence from={178} durationInFrames={20}>
        <Audio src={staticFile('testimonianza2/sfx_whoosh.wav')} volume={0.42} />
      </Sequence>
      <Sequence from={180 + 46} durationInFrames={12}>
        <Audio src={staticFile('testimonianza2/sfx_tap.wav')} volume={0.65} />
      </Sequence>
      <Sequence from={180 + 62} durationInFrames={30}>
        <Audio src={staticFile('testimonianza2/sfx_alarm.wav')} volume={0.62} />
      </Sequence>

      {/* Scene 3 transition & strikethrough whoosh */}
      <Sequence from={388} durationInFrames={20}>
        <Audio src={staticFile('testimonianza2/sfx_whoosh.wav')} volume={0.4} />
      </Sequence>
      <Sequence from={390 + 42} durationInFrames={20}>
        <Audio src={staticFile('testimonianza2/sfx_whoosh.wav')} volume={0.35} />
      </Sequence>

      {/* Scene 4 merge snap & live sync chimes */}
      <Sequence from={598} durationInFrames={20}>
        <Audio src={staticFile('testimonianza2/sfx_whoosh.wav')} volume={0.45} />
      </Sequence>
      <Sequence from={600 + 32} durationInFrames={40}>
        <Audio src={staticFile('testimonianza2/sfx_sync_chime.wav')} volume={0.58} />
      </Sequence>
      <Sequence from={600 + 128} durationInFrames={35}>
        <Audio src={staticFile('testimonianza2/sfx_msg_pop.wav')} volume={0.45} />
      </Sequence>

      {/* Scene 5 transition & CTA chime */}
      <Sequence from={838} durationInFrames={20}>
        <Audio src={staticFile('testimonianza2/sfx_whoosh.wav')} volume={0.42} />
      </Sequence>
      <Sequence from={840 + 82} durationInFrames={45}>
        <Audio src={staticFile('testimonianza2/sfx_sync_chime.wav')} volume={0.5} />
      </Sequence>
    </AbsoluteFill>
  );
};
