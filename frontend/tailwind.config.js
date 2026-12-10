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

        /* ── Palette: DARK NAVY + BLACK + WHITE only ── */
        ink: '#05060A',
        navy: {
          950: '#050A18',
          900: '#0A1428',
          800: '#0F1D3A',
          700: '#16284F',
          600: '#1E3566',
        },

        /* Legacy names remapped into the palette so old classes stay on-brand */
        surface: {
          950: '#05060A',
          900: '#050A18',
          800: '#0A1428',
          700: '#0F1D3A',
          600: '#16284F',
          500: '#1E3566',
        },
        brand: {
          DEFAULT: '#FFFFFF',
          50: '#FFFFFF',
          100: '#FFFFFF',
          200: '#FFFFFF',
          300: '#FFFFFF',
          400: '#FFFFFF',
          500: '#FFFFFF',
          600: '#1E3566',
          700: '#16284F',
          800: '#0F1D3A',
          900: '#0A1428',
          glow: 'rgba(255, 255, 255, 0.22)',
          soft: 'rgba(255, 255, 255, 0.06)',
        },
        emerald: {
          accent: '#FFFFFF',
        },
        platform: {
          mynavi: '#1E3566',
          careercross: '#1E3566',
          wantedly: '#1E3566',
          careerforum: '#1E3566',
          gaijinpot: '#1E3566',
        },
        dark: {
          900: '#05060A',
          800: '#050A18',
          700: '#0A1428',
          600: '#0F1D3A',
          500: '#16284F',
        },
        accent: {
          DEFAULT: '#1E3566',
          light: '#FFFFFF',
          dark: '#16284F',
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
      },

      boxShadow: {
        soft: '0 4px 24px -4px rgba(0, 0, 0, 0.45), 0 0 0 1px rgba(255, 255, 255, 0.04)',
        lift: '0 12px 40px -8px rgba(0, 0, 0, 0.55), 0 0 0 1px rgba(255, 255, 255, 0.06)',
        glow: '0 0 0 1px rgba(255,255,255,0.9), 0 10px 40px -10px rgba(255,255,255,0.35)',
        'glow-sm': '0 8px 28px -10px rgba(255,255,255,0.35)',
        'accent-glow': 'inset 0 1px 0 rgba(255,255,255,0.12), 0 8px 24px -8px rgba(5,10,24,0.9)',
        glass: 'inset 0 1px 0 0 rgba(255, 255, 255, 0.06), 0 8px 32px -8px rgba(0, 0, 0, 0.5)',
      },

      backgroundImage: {
        'accent-gradient': 'linear-gradient(145deg, #1E3566 0%, #0F1D3A 60%, #050A18 100%)',
        'brand-gradient': 'linear-gradient(180deg, #FFFFFF 0%, #E9EDF5 100%)',
        'brand-gradient-soft': 'linear-gradient(135deg, rgba(30,53,102,0.35) 0%, rgba(10,20,40,0.2) 100%)',
        'mesh-dark': 'radial-gradient(ellipse 80% 60% at 20% 10%, rgba(30,53,102,0.35), transparent 55%), radial-gradient(ellipse 60% 50% at 80% 90%, rgba(15,29,58,0.4), transparent 50%)',
        shimmer:
          'linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.06) 50%, transparent 100%)',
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
        'fade-slow': 'fadeOnly 1.4s ease-out both',
      },

      keyframes: {
        fadeIn: {
          '0%': { opacity: '0', transform: 'translateY(8px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeOnly: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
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
