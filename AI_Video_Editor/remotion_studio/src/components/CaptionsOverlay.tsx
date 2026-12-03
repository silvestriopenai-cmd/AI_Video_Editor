import React, { useMemo } from 'react';
import { AbsoluteFill, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { COLORS, FONTS, SAFE_ZONES, SPRING_PRESETS } from '../constants';
import type { WordTimestamp } from '../types';

interface CaptionsOverlayProps {
  words: WordTimestamp[];
  wordsPerGroup?: number;
  visible?: boolean;
  highlightKeywords?: string[];
  accentColor?: string;
  position?: 'center-low' | 'top';
}

interface CaptionGroup {
  words: WordTimestamp[];
  start: number;
  end: number;
}

/**
 * Captions calibrati su styleguide.md:
 * - Sentence case, 1-3 parole per riga
 * - Nessun box di sfondo: bianco puro con drop-shadow forte
 * - Parole chiave evidenziate in verde neon (#22F02C) con glow
 */
export const CaptionsOverlay: React.FC<CaptionsOverlayProps> = ({
  words,
  wordsPerGroup = 3,
  visible = true,
  highlightKeywords = [],
  accentColor,
  position = 'center-low',
}) => {
  const kwColor = accentColor ?? COLORS.accent;
  const kwGlow = accentColor ? `${accentColor}66` : COLORS.accentGlow;
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  const currentTime = frame / fps;

  const normalizedKeywords = useMemo(
    () => new Set(highlightKeywords.map((k) => k.toLowerCase().trim())),
    [highlightKeywords]
  );

  const groups = useMemo<CaptionGroup[]>(() => {
    const result: CaptionGroup[] = [];
    let current: WordTimestamp[] = [];

    for (let i = 0; i < words.length; i++) {
      const w = words[i];
      current.push(w);

      const text = w.word.trim();
      const endsClause = /[.,!?;:]$/.test(text);
      const next = words[i + 1];
      const nextText = next ? next.word.trim() : '';
      const nextEndsSentence = next ? /[.,!?;:]$/.test(nextText) : false;
      const pauseAfter = next ? next.start - w.end > 0.22 : true;

      // Keep final short word (e.g. "Questura.") attached to "sul portale della" (up to 4 words)
      const keepNextToFinishClause =
        !endsClause &&
        !pauseAfter &&
        current.length === wordsPerGroup &&
        nextEndsSentence &&
        current.length < 4;

      if (
        !next ||
        endsClause ||
        pauseAfter ||
        (current.length >= wordsPerGroup && !keepNextToFinishClause) ||
        current.length >= 5
      ) {
        result.push({
          words: current,
          start: current[0].start,
          end: current[current.length - 1].end,
        });
        current = [];
      }
    }
    return result;
  }, [words, wordsPerGroup]);

  if (!visible || words.length === 0) {
    return null;
  }

  const activeGroup = groups.find(
    (g) => currentTime >= g.start && currentTime <= g.end + 0.08
  );

  if (!activeGroup) {
    return null;
  }

  const isVertical = height > width;
  const safeZone = isVertical ? SAFE_ZONES.vertical9x16 : SAFE_ZONES.horizontal16x9;
  const groupStartFrame = Math.round(activeGroup.start * fps);
  const pop = spring({
    frame: Math.max(0, frame - groupStartFrame),
    fps,
    config: SPRING_PRESETS.snappy,
  });

  const isTop = position === 'top';
  // Se non siamo in top, manteniamo i sottotitoli ben sopra le card/CTA ma sotto al grafico centrale
  return (
    <AbsoluteFill
      style={{
        pointerEvents: 'none',
        justifyContent: isTop ? 'flex-start' : 'flex-end',
        alignItems: 'center',
        paddingTop: isTop ? safeZone.top + 40 : 0,
        paddingBottom: isTop ? 0 : isVertical ? safeZone.bottom + 220 : safeZone.bottom,
        paddingLeft: isVertical ? 80 : safeZone.left,
        paddingRight: isVertical ? 80 : safeZone.left,
      }}
    >
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'center',
          alignItems: 'baseline',
          textAlign: 'center',
          gap: '12px',
          opacity: pop,
          transform: `translateY(${(1 - pop) * 12}px) scale(${0.97 + pop * 0.03})`,
        }}
      >
        {activeGroup.words.map((w, idx) => {
          const cleanWord = w.word.trim();
          const stripped = cleanWord.replace(/[.,!?;:"'()]/g, '').toLowerCase();
          const isKeyword = normalizedKeywords.has(stripped);
          const isSoloKeyword = isKeyword && activeGroup.words.length === 1;

          return (
            <span
              key={`${w.start}-${idx}`}
              style={{
                fontFamily: isKeyword ? FONTS.headingItalic : FONTS.captions,
                fontStyle: isKeyword ? 'italic' : 'normal',
                fontSize: isSoloKeyword ? (isVertical ? 84 : 68) : isVertical ? 56 : 48,
                fontWeight: isSoloKeyword ? 900 : 800,
                lineHeight: 1.15,
                letterSpacing: '-0.02em',
                color: isKeyword ? kwColor : COLORS.textPrimary,
                textShadow: isKeyword
                  ? `0 4px 16px rgba(0,0,0,0.92), 0 0 16px ${kwGlow}`
                  : '0 4px 16px rgba(0,0,0,0.92), 0 1px 4px rgba(0,0,0,0.95)',
              }}
            >
              {cleanWord}
            </span>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
