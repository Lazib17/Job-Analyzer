/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        /* Semantic bridges → CSS vars in index.css */
        border: 'hsl(var(--border) / <alpha-value>)',
        input: 'hsl(var(--input) / <alpha-value>)',
        ring: 'hsl(var(--ring) / <alpha-value>)',
        background: 'hsl(var(--background) / <alpha-value>)',
        foreground: 'hsl(var(--foreground) / <alpha-value>)',
        primary: {
          DEFAULT: 'hsl(var(--primary) / <alpha-value>)',
          foreground: 'hsl(var(--primary-foreground) / <alpha-value>)',
        },
        muted: {
          DEFAULT: 'hsl(var(--muted) / <alpha-value>)',
          foreground: 'hsl(var(--muted-foreground) / <alpha-value>)',
        },
        card: {
          DEFAULT: 'hsl(var(--card) / <alpha-value>)',
          foreground: 'hsl(var(--card-foreground) / <alpha-value>)',
        },

        black: '#05070D',
        navy: {
          50: '#EEF2FB',
          100: '#D9E1F5',
          200: '#B3C3EA',
          300: '#8FA6E0',
          400: '#5E7CCB',
          500: '#3557B5',
          600: '#24408A',
          700: '#1A2F66',
          800: '#10204A',
          900: '#0A1330',
          950: '#060B1A',
        },
        surface: {
          950: '#05070D',
          900: '#0A1330',
          800: '#10204A',
          700: '#1A2F66',
          600: '#24408A',
          500: '#3557B5',
        },
        brand: {
          DEFAULT: '#3557B5',
          50: '#EEF2FB',
          100: '#D9E1F5',
          200: '#B3C3EA',
          300: '#8FA6E0',
          400: '#5E7CCB',
          500: '#3557B5',
          600: '#24408A',
          700: '#1A2F66',
          800: '#10204A',
          900: '#0A1330',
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
        dark: {
          900: '#05070D',
          800: '#060B1A',
          700: '#0A1330',
          600: '#10204A',
          500: '#1A2F66',
        },
        accent: {
          DEFAULT: '#3557B5',
          light: '#8FA6E0',
          dark: '#1A2F66',
        },
      },

      fontFamily: {
        sans: ['"Geist Variable"', '"Noto Sans JP Variable"', 'system-ui', 'sans-serif'],
        display: ['"Geist Variable"', '"Noto Sans JP Variable"', 'system-ui', 'sans-serif'],
        mono: ['"Geist Mono Variable"', 'ui-monospace', 'monospace'],
      },

      fontSize: {
        'display-2xl': ['4.5rem', { lineHeight: '1.05', letterSpacing: '-0.04em', fontWeight: '700' }],
        'display-xl': ['3.75rem', { lineHeight: '1.08', letterSpacing: '-0.035em', fontWeight: '700' }],
        'display-lg': ['3rem', { lineHeight: '1.1', letterSpacing: '-0.03em', fontWeight: '650' }],
        'display-md': ['2.25rem', { lineHeight: '1.15', letterSpacing: '-0.025em', fontWeight: '650' }],
        'display-sm': ['1.875rem', { lineHeight: '1.2', letterSpacing: '-0.02em', fontWeight: '600' }],
      },

      borderRadius: {
        '2xl': '1rem',
        '3xl': '1.5rem',
        '4xl': '2rem',
        card: '20px',
        control: '12px',
      },

      boxShadow: {
        soft: 'inset 0 1px 0 rgba(255,255,255,0.06), 0 24px 60px -24px rgba(0,0,0,0.85)',
        card: 'inset 0 1px 0 rgba(255,255,255,0.06), 0 24px 60px -24px rgba(0,0,0,0.85)',
        lift: 'inset 0 1px 0 rgba(255,255,255,0.08), 0 30px 80px -20px rgba(6,11,26,0.95), 0 0 0 1px rgba(53,87,181,0.25)',
        glow: '0 0 0 1px rgba(255,255,255,0.9), 0 8px 30px -6px rgba(143,166,224,0.45)',
        'glow-sm': '0 0 0 1px rgba(255,255,255,0.9), 0 8px 30px -6px rgba(143,166,224,0.45)',
        'accent-glow': '0 8px 30px -6px rgba(143,166,224,0.45)',
        glass: 'inset 0 1px 0 rgba(255,255,255,0.06), 0 24px 60px -24px rgba(0,0,0,0.85)',
      },

      backgroundImage: {
        'accent-gradient': 'linear-gradient(180deg, #FFFFFF 0%, #D9E1F5 100%)',
        'brand-gradient': 'linear-gradient(90deg, #3557B5 0%, #FFFFFF 100%)',
        'brand-gradient-soft':
          'linear-gradient(135deg, rgba(26,47,102,0.35) 0%, rgba(10,19,48,0.2) 100%)',
        'mesh-dark':
          'radial-gradient(70% 50% at 85% 0%, #1A2F66 0%, transparent 60%), radial-gradient(50% 40% at 0% 100%, #0A1330 0%, transparent 60%)',
        shimmer:
          'linear-gradient(90deg, #0A1330 0%, #10204A 50%, #0A1330 100%)',
      },

      transitionDuration: {
        micro: '180ms',
        soft: '220ms',
      },

      animation: {
        'fade-in': 'fadeIn 0.5s ease-out',
        'fade-up': 'fadeUp 0.55s cubic-bezier(0.22, 1, 0.36, 1)',
        shimmer: 'shimmer 1.6s ease-in-out infinite',
        'pulse-glow': 'pulseGlow 3.5s ease-in-out infinite',
        float: 'float 6s ease-in-out infinite',
      },

      keyframes: {
        fadeIn: {
          '0%': { opacity: '0', transform: 'translateY(8px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(16px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        pulseGlow: {
          '0%, 100%': { opacity: '0.45' },
          '50%': { opacity: '0.85' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
      },
    },
  },
  plugins: [],
};
