import { loadFont as loadBungee } from '@remotion/google-fonts/Bungee';
import { loadFont as loadInter } from '@remotion/google-fonts/Inter';
import { loadFont as loadLobster } from '@remotion/google-fonts/Lobster';
import { loadFont as loadRye } from '@remotion/google-fonts/Rye';
import { loadFont as loadJetBrainsMono } from '@remotion/google-fonts/JetBrainsMono';
import type { SpringConfig } from 'remotion';

/**
 * Tipografia centralizzata (@remotion/google-fonts — calibrata da reference in 03_brand_kit/styleguide.md).
 */
const interFont = loadInter('normal', {
  weights: ['500', '600', '700', '800', '900'],
  subsets: ['latin'],
});

const interItalicFont = loadInter('italic', {
  weights: ['700', '800'],
  subsets: ['latin'],
});

const jetBrainsMonoFont = loadJetBrainsMono('normal', {
  weights: ['600', '700'],
  subsets: ['latin'],
});

const bungeeFont = loadBungee('normal', {
  subsets: ['latin'],
});

const ryeFont = loadRye('normal', {
  subsets: ['latin'],
});

const lobsterFont = loadLobster('normal', {
  subsets: ['latin'],
});

export const FONTS = {
  cuban: bungeeFont.fontFamily,
  cubanSerif: ryeFont.fontFamily,
  cubanScript: lobsterFont.fontFamily,
  heading: interFont.fontFamily,
  headingItalic: interItalicFont.fontFamily,
  captions: interFont.fontFamily,
  mono: jetBrainsMonoFont.fontFamily,
} as const;

/**
 * Palette colori calibrata dalle 6 reference reali (stile GreenTheory).
 */
export const COLORS = {
  bgDark: '#0D0B07',
  cardSurface: 'rgba(18, 16, 10, 0.90)',
  cardSurfaceGradient: 'linear-gradient(180deg, rgba(14, 12, 8, 0.90) 0%, rgba(56, 44, 12, 0.94) 100%)',
  cardBorder: 'rgba(255, 214, 10, 0.30)',
  textPrimary: '#FFFFFF',
  textSecondary: '#E5DFCE',
  textOnAccent: '#0D0B07',
  accent: '#FFD60A',
  accentLight: '#FFE64D',
  accentDeep: '#E6A800',
  ctaGradient: 'linear-gradient(180deg, #FFE64D 0%, #E6A800 100%)',
  accentGlow: 'rgba(255, 214, 10, 0.55)',
  alert: '#FF4D4F',
} as const;

/**
 * Palette "stile cubano" (insegne vintage dell'Avana): turchese, corallo, giallo sole, crema.
 */
export const CUBAN = {
  turquoise: '#12D6C4',
  turquoiseDeep: '#0A8F86',
  coral: '#FF5A36',
  sun: '#FFC93C',
  cream: '#FFF1D0',
  ink: '#1B1209',
} as const;

/**
 * Safe Zones obbligatorie per 9:16 (1080x1920) — da AGENTS.md.
 * Nessun testo, sottotitolo o card importante deve invadere questi margini.
 */
export const SAFE_ZONES = {
  vertical9x16: {
    top: 250,
    bottom: 400,
    right: 150,
    left: 60,
  },
  horizontal16x9: {
    top: 80,
    bottom: 100,
    right: 120,
    left: 120,
  },
} as const;

/**
 * Preset fisici per spring() di Remotion (vietato interpolate lineare su UI/testo).
 */
export const SPRING_PRESETS: Record<'snappy' | 'smooth' | 'heavy' | 'bouncy', Partial<SpringConfig>> = {
  bouncy: {
    damping: 9,
    stiffness: 170,
    mass: 0.7,
  },
  snappy: {
    damping: 16,
    stiffness: 220,
    mass: 0.7,
  },
  smooth: {
    damping: 22,
    stiffness: 130,
    mass: 1.0,
  },
  heavy: {
    damping: 26,
    stiffness: 95,
    mass: 1.4,
  },
};

/**
 * Parametri di micro-movimento camera (slow zoom 2-3% per dinamismo).
 */
export const CAMERA_MOTION = {
  subtleZoomMin: 1.0,
  subtleZoomMax: 1.03,
  punchInScale: 1.07,
} as const;
