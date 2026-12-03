import React from 'react';
import {
  AbsoluteFill,
  Audio,
  Img,
  interpolate,
  OffthreadVideo,
  Sequence,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import {
  AlertTriangle,
  CheckCircle2,
  Clock,
  MessageCircle,
  Send,
  Sparkles,
  Star,
} from 'lucide-react';
import { FONTS, SAFE_ZONES } from '../constants';
import { SOFTWARENT_0214_WORDS, WordTiming } from '../softwarent0214Words';

export const SOFTWARENT_0214_FRAMES = 2820;

const SR = {
  bg: '#0B0A07',
  orange: '#FF5A1F',
  ivory: '#F5F4EF',
  green: '#22C55E',
  red: '#EF4444',
  cardBg: 'rgba(14, 13, 10, 0.88)',
  cardBorder: 'rgba(255, 90, 31, 0.38)',
} as const;

const SPRING_UI = { damping: 14, stiffness: 170, mass: 0.85 };

interface Chunk {
  words: WordTiming[];
  start: number;
  end: number;
}

function buildCaptionChunks(words: WordTiming[], chunkSize = 4): Chunk[] {
  const chunks: Chunk[] = [];
  for (let i = 0; i < words.length; i += chunkSize) {
    const slice = words.slice(i, i + chunkSize);
    if (slice.length > 0) {
      chunks.push({
        words: slice,
        start: slice[0].start,
        end: slice[slice.length - 1].end,
      });
    }
  }
  return chunks;
}

const CAPTION_CHUNKS = buildCaptionChunks(SOFTWARENT_0214_WORDS, 4);

const PopCard: React.FC<{
  from: number;
  duration: number;
  children: React.ReactNode;
}> = ({ from, duration, children }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (frame < from || frame >= from + duration) return null;

  const localFrame = frame - from;
  const enter = spring({ frame: localFrame, fps, config: SPRING_UI });
  const exit =
    localFrame > duration - 12
      ? spring({ frame: duration - localFrame, fps, config: SPRING_UI })
      : 1;
  const scale = 0.86 + 0.14 * Math.min(enter, exit);
  const opacity = Math.min(enter, exit);

  return (
    <div
      style={{
        transform: `scale(${scale}) translateY(${(1 - enter) * 18}px)`,
        opacity,
      }}
    >
      {children}
    </div>
  );
};

export interface SoftwaRent0214Props {
  hasVideo?: boolean;
}

export const SoftwaRent0214Composition: React.FC<SoftwaRent0214Props> = ({
  hasVideo = false,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const currentSec = frame / fps;

  const activeChunk = CAPTION_CHUNKS.find(
    (c) => currentSec >= c.start - 0.04 && currentSec <= c.end + 0.12
  );

  const safe = SAFE_ZONES.vertical9x16;

  return (
    <AbsoluteFill style={{ backgroundColor: SR.bg }}>
      {/* Background: Full Beat-by-Beat Blender 3D Scenes (1080x1920 @ 30fps) */}
      <AbsoluteFill>
        {/* Beat 1a (0.00 -> 2.40s): Noleggiatore col cappuccio che dorme alle 02:14 */}
        <Sequence from={0} durationInFrames={72}>
          <OffthreadVideo
            src={staticFile('softwarent_0214/scene_sleep_0214.mp4')}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
        </Sequence>

        {/* Beat 1b (2.40 -> 6.50s): Due autonoleggi da lontano (-450 € -> +450 €) */}
        <Sequence from={72} durationInFrames={123}>
          <OffthreadVideo
            src={staticFile('softwarent_0214/two_rentals.mp4')}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
        </Sequence>

        {/* Beat 2 (6.50 -> 15.00s): Cosa succede mentre dormi */}
        <Sequence from={195} durationInFrames={255}>
          {hasVideo ? (
            <OffthreadVideo
              src={staticFile('softwarent_0214/diorama_bg.mp4')}
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
          ) : (
            <Img
              src={staticFile('softwarent_0214/qa_preview.png')}
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
          )}
        </Sequence>

        {/* Beat 3a (15.00 -> 23.00s): Turista tedesco atterra tardi e scrive su WhatsApp */}
        <Sequence from={450} durationInFrames={240}>
          <OffthreadVideo
            src={staticFile('softwarent_0214/scene_tourist_airport.mp4')}
            playbackRate={0.3125}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
        </Sequence>

        {/* Beat 3b (23.00 -> 34.00s): Strada parallela -> prenota lì */}
        <Sequence from={690} durationInFrames={330}>
          <OffthreadVideo
            src={staticFile('softwarent_0214/scene_parallel_street.mp4')}
            playbackRate={0.227}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
        </Sequence>

        {/* Beat 4 (34.00 -> 46.50s): Mattina dopo tra chat EN / PL / DE */}
        <Sequence from={1020} durationInFrames={375}>
          <OffthreadVideo
            src={staticFile('softwarent_0214/scene_morning_chaos.mp4')}
            playbackRate={0.20}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
        </Sequence>

        {/* Beat 5 (46.50 -> 69.50s): Scintilla SoftwaRent legge flotta + acconto 4s */}
        <Sequence from={1395} durationInFrames={690}>
          <OffthreadVideo
            src={staticFile('softwarent_0214/scene_spark_automation.mp4')}
            playbackRate={0.13}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
        </Sequence>

        {/* Beat 6 (69.50 -> 83.50s): Ore 08:00 Kevin, contratto/documenti/acconto pronti */}
        <Sequence from={2085} durationInFrames={420}>
          <OffthreadVideo
            src={staticFile('softwarent_0214/scene_kevin_0800.mp4')}
            playbackRate={0.18}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
        </Sequence>

        {/* Beat 7 (83.50 -> 94.00s): Veniamo anche noi nel tuo autonoleggio (Consulenza 20 min) */}
        <Sequence from={2505} durationInFrames={315}>
          <OffthreadVideo
            src={staticFile('softwarent_0214/scene_cta_visit.mp4')}
            playbackRate={0.238}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
        </Sequence>

        {/* Subtle top/bottom vignette for caption & card legibility */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'linear-gradient(180deg, rgba(11,10,7,0.52) 0%, rgba(11,10,7,0.05) 35%, rgba(11,10,7,0.08) 62%, rgba(11,10,7,0.72) 100%)',
          }}
        />
      </AbsoluteFill>

      {/* Audio: ElevenLabs Antonio Farina + Custom SFX Cues */}
      <Audio src={staticFile('softwarent_0214/vo_0214_v2.mp3')} volume={1.0} />
      <Sequence from={12} durationInFrames={45}>
        <Audio src={staticFile('softwarent_0214/sfx_clock_tick.mp3')} volume={0.55} />
      </Sequence>
      <Sequence from={570} durationInFrames={36}>
        <Audio src={staticFile('softwarent_0214/sfx_whatsapp.mp3')} volume={0.6} />
      </Sequence>
      <Sequence from={1485} durationInFrames={60}>
        <Audio src={staticFile('softwarent_0214/sfx_spark.mp3')} volume={0.65} />
      </Sequence>
      <Sequence from={1775} durationInFrames={45}>
        <Audio src={staticFile('softwarent_0214/sfx_cash.mp3')} volume={0.65} />
      </Sequence>
      <Sequence from={2100} durationInFrames={45}>
        <Audio src={staticFile('softwarent_0214/sfx_clock_tick.mp3')} volume={0.45} />
      </Sequence>

      {/* Upper Safe-Zone UI Overlays */}
      <div
        style={{
          position: 'absolute',
          top: safe.top,
          left: safe.left,
          right: safe.right,
          display: 'flex',
          flexDirection: 'column',
          gap: 14,
        }}
      >
        {/* Beat 1: Hook 02:14 Alert */}
        <PopCard from={10} duration={185}>
          <div
            style={{
              backgroundColor: SR.cardBg,
              border: `2px solid ${SR.red}`,
              borderRadius: 18,
              padding: '14px 18px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              boxShadow: '0 14px 36px rgba(0,0,0,0.45)',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <Clock size={26} color={SR.orange} />
              <span
                style={{
                  fontFamily: FONTS.mono,
                  fontSize: 28,
                  fontWeight: 700,
                  color: SR.ivory,
                }}
              >
                02:14
              </span>
            </div>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 8,
                backgroundColor: 'rgba(239, 68, 68, 0.18)',
                padding: '6px 12px',
                borderRadius: 10,
              }}
            >
              <AlertTriangle size={20} color={SR.red} />
              <span
                style={{
                  fontFamily: FONTS.heading,
                  fontSize: 24,
                  fontWeight: 800,
                  color: SR.red,
                }}
              >
                -450 €
              </span>
            </div>
          </div>
        </PopCard>

        {/* Beat 3: Corpo 1 WhatsApp Tourist */}
        <PopCard from={540} duration={400}>
          <div
            style={{
              backgroundColor: SR.cardBg,
              border: `1.5px solid rgba(34, 197, 94, 0.45)`,
              borderRadius: 18,
              padding: '16px 18px',
              display: 'flex',
              flexDirection: 'column',
              gap: 8,
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <MessageCircle size={22} color={SR.green} />
                <span
                  style={{
                    fontFamily: FONTS.mono,
                    fontSize: 18,
                    fontWeight: 700,
                    color: SR.green,
                  }}
                >
                  WHATSAPP • DE
                </span>
              </div>
              <span
                style={{
                  fontFamily: FONTS.mono,
                  fontSize: 18,
                  fontWeight: 700,
                  color: SR.red,
                }}
              >
                +12 MIN • PERSO
              </span>
            </div>
            <div
              style={{
                fontFamily: FONTS.heading,
                fontSize: 24,
                fontWeight: 600,
                color: SR.ivory,
              }}
            >
              “Haben Sie morgen ein Auto frei?”
            </div>
          </div>
        </PopCard>

        {/* Beat 4: Loop Aperto 1 — Language Chaos */}
        <PopCard from={980} duration={370}>
          <div
            style={{
              backgroundColor: SR.cardBg,
              border: `1.5px solid ${SR.cardBorder}`,
              borderRadius: 18,
              padding: '14px 18px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            <span
              style={{
                fontFamily: FONTS.heading,
                fontSize: 22,
                fontWeight: 700,
                color: SR.ivory,
              }}
            >
              Traduzioni manuali
            </span>
            <div style={{ display: 'flex', gap: 8 }}>
              {['DE', 'PL', 'EN'].map((lang) => (
                <span
                  key={lang}
                  style={{
                    fontFamily: FONTS.mono,
                    fontSize: 18,
                    fontWeight: 700,
                    color: SR.bg,
                    backgroundColor: SR.orange,
                    padding: '4px 10px',
                    borderRadius: 8,
                  }}
                >
                  {lang}
                </span>
              ))}
            </div>
          </div>
        </PopCard>

        {/* Beat 5: Corpo 2 — Kevin & SoftwaRent Spark */}
        <PopCard from={1460} duration={360}>
          <div
            style={{
              backgroundColor: SR.cardBg,
              border: `2px solid ${SR.orange}`,
              borderRadius: 18,
              padding: '16px 18px',
              display: 'flex',
              flexDirection: 'column',
              gap: 10,
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <Sparkles size={22} color={SR.orange} />
                <span
                  style={{
                    fontFamily: FONTS.mono,
                    fontSize: 19,
                    fontWeight: 700,
                    color: SR.orange,
                  }}
                >
                  AUTOMAZIONE KEVIN
                </span>
              </div>
              <span
                style={{
                  fontFamily: FONTS.mono,
                  fontSize: 20,
                  fontWeight: 700,
                  color: SR.green,
                }}
              >
                4 SEC
              </span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <span style={{ fontFamily: FONTS.heading, fontSize: 23, fontWeight: 700, color: SR.ivory }}>
                Flotta reale + Risposta DE
              </span>
              <span
                style={{
                  fontFamily: FONTS.heading,
                  fontSize: 24,
                  fontWeight: 900,
                  color: SR.green,
                }}
              >
                +150 €
              </span>
            </div>
          </div>
        </PopCard>

        {/* Beat 7: Corpo 3 — 08:00 Dawn Relief */}
        <PopCard from={2095} duration={330}>
          <div
            style={{
              backgroundColor: SR.cardBg,
              border: `2px solid ${SR.green}`,
              borderRadius: 18,
              padding: '16px 18px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <CheckCircle2 size={26} color={SR.green} />
              <div>
                <div style={{ fontFamily: FONTS.mono, fontSize: 22, fontWeight: 700, color: SR.green }}>
                  08:00 • PRONTO
                </div>
                <div style={{ fontFamily: FONTS.heading, fontSize: 20, fontWeight: 600, color: SR.ivory }}>
                  Non ha toccato niente
                </div>
              </div>
            </div>
            <div style={{ display: 'flex', gap: 3 }}>
              {[0, 1, 2, 3, 4].map((i) => (
                <Star key={i} size={18} fill={SR.orange} color={SR.orange} />
              ))}
            </div>
          </div>
        </PopCard>

        {/* Beat 8: CTA Card */}
        <PopCard from={2460} duration={360}>
          <div
            style={{
              backgroundColor: SR.cardBg,
              border: `2px solid ${SR.orange}`,
              borderRadius: 20,
              padding: '18px 20px',
              display: 'flex',
              flexDirection: 'column',
              gap: 8,
              boxShadow: '0 16px 40px rgba(255, 90, 31, 0.25)',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <Send size={22} color={SR.orange} />
              <span
                style={{
                  fontFamily: FONTS.heading,
                  fontSize: 28,
                  fontWeight: 900,
                  color: SR.ivory,
                }}
              >
                Scrivi <span style={{ color: SR.orange }}>“INFO”</span> nei commenti
              </span>
            </div>
            <span
              style={{
                fontFamily: FONTS.heading,
                fontSize: 20,
                fontWeight: 600,
                color: 'rgba(245, 244, 239, 0.85)',
              }}
            >
              Consulenza gratuita 20 min • Anche nel tuo autonoleggio
            </span>
          </div>
        </PopCard>
      </div>

      {/* Word-by-Word Kinetic Captions (inside 9:16 Safe Zone above bottom: 400) */}
      {activeChunk && (
        <div
          style={{
            position: 'absolute',
            bottom: safe.bottom + 24,
            left: safe.left,
            right: safe.right,
            display: 'flex',
            justifyContent: 'center',
          }}
        >
          <div
            style={{
              backgroundColor: 'rgba(11, 10, 7, 0.84)',
              border: '1px solid rgba(255, 255, 255, 0.12)',
              borderRadius: 16,
              padding: '12px 20px',
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'center',
              gap: '8px 14px',
              maxWidth: '100%',
            }}
          >
            {activeChunk.words.map((w, idx) => {
              const isActive = currentSec >= w.start - 0.03 && currentSec <= w.end + 0.06;
              return (
                <span
                  key={`${w.start}-${idx}`}
                  style={{
                    display: 'inline-block',
                    fontFamily: FONTS.captions,
                    fontSize: 38,
                    fontWeight: 900,
                    lineHeight: 1.15,
                    color: isActive ? SR.orange : SR.ivory,
                    transform: isActive ? 'scale(1.03)' : 'scale(1)',
                    textShadow: '0 2px 10px rgba(0,0,0,0.6)',
                  }}
                >
                  {w.word}
                </span>
              );
            })}
          </div>
        </div>
      )}
    </AbsoluteFill>
  );
};
