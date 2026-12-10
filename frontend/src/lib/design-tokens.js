/**
 * Design tokens for JS consumers (Recharts, Framer Motion, inline styles).
 * Navy, black, and white only.
 */

export const colors = {
  surface: {
    950: '#05070D',
    900: '#0A1330',
    800: '#10204A',
    700: '#1A2F66',
    600: '#24408A',
  },
  brand: {
    DEFAULT: '#3557B5',
    300: '#8FA6E0',
    400: '#5E7CCB',
    500: '#3557B5',
    600: '#24408A',
    700: '#1A2F66',
    glow: 'rgba(143, 166, 224, 0.35)',
    soft: 'rgba(53, 87, 181, 0.12)',
  },
  platform: {
    mynavi: '#5E7CCB',
    careercross: '#8FA6E0',
    wantedly: '#B3C3EA',
    careerforum: '#3557B5',
    gaijinpot: '#24408A',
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

export const brandGradientStops = [
  { offset: '0%', color: '#3557B5' },
  { offset: '100%', color: '#8FA6E0' },
];

export function scoreColor(score) {
  if (score == null) return colors.white[30];
  if (score >= 80) return '#FFFFFF';
  if (score >= 60) return '#8FA6E0';
  return '#3557B5';
}

export function platformColor() {
  return '#5E7CCB';
}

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
    whileHover: { y: -2 },
    whileTap: { scale: 0.98 },
    transition: { duration: 0.18 },
  },
  stagger: {
    animate: { transition: { staggerChildren: 0.04 } },
  },
};
