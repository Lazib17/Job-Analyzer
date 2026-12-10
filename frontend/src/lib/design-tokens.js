/**
 * Design tokens for JS consumers (Recharts, Framer Motion, inline styles).
 * Keep in sync with tailwind.config.js / index.css.
 */

export const colors = {
  ink: '#05060A',
  navy: {
    950: '#050A18',
    900: '#0A1428',
    800: '#0F1D3A',
    700: '#16284F',
    600: '#1E3566',
  },
  // Legacy names kept so existing imports compile — values are inside the navy/black/white palette
  surface: {
    950: '#05060A',
    900: '#050A18',
    800: '#0A1428',
    700: '#0F1D3A',
    600: '#16284F',
  },
  brand: {
    DEFAULT: '#FFFFFF',
    300: '#FFFFFF',
    400: '#FFFFFF',
    500: '#FFFFFF',
    600: '#1E3566',
    700: '#16284F',
    paper: '#FFFFFF',
    glow: 'rgba(255, 255, 255, 0.22)',
    soft: 'rgba(255, 255, 255, 0.06)',
  },
  platform: {
    mynavi: '#1E3566',
    careercross: '#1E3566',
    wantedly: '#1E3566',
    careerforum: '#1E3566',
    gaijinpot: '#1E3566',
  },
  white: {
    full: '#ffffff',
    90: 'rgba(255,255,255,0.9)',
    70: 'rgba(255,255,255,0.7)',
    50: 'rgba(255,255,255,0.5)',
    30: 'rgba(255,255,255,0.3)',
    10: 'rgba(255,255,255,0.1)',
    6: 'rgba(255,255,255,0.06)',
  },
};

/** Gradient stops for Recharts / SVG — navy → white */
export const brandGradientStops = [
  { offset: '0%', color: '#1E3566' },
  { offset: '100%', color: '#FFFFFF' },
];

/** Score → colour helper. Brightness, not hue: high = white, mid = 70% white, low = navy. */
export function scoreColor(score) {
  if (score == null) return colors.white[30];
  if (score >= 80) return colors.white.full;
  if (score >= 60) return colors.white[70];
  if (score >= 40) return colors.white[50];
  return '#1E3566';
}

/** Every job board gets the same navy badge — the label tells them apart. */
export function platformColor() {
  return colors.navy[600];
}

/** Shared Framer Motion presets */
export const motionPresets = {
  fadeUp: {
    initial: { opacity: 0, y: 16 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -8 },
    transition: { duration: 0.35, ease: [0.22, 1, 0.36, 1] },
  },
  page: {
    initial: { opacity: 0, y: 12 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -8 },
    transition: { duration: 0.28, ease: [0.22, 1, 0.36, 1] },
  },
  hoverLift: {
    whileHover: { scale: 1.02, y: -2 },
    whileTap: { scale: 0.98 },
    transition: { duration: 0.18 },
  },
  stagger: {
    animate: { transition: { staggerChildren: 0.08 } },
  },
};
