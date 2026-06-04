import type { Config } from 'tailwindcss'

export default {
  content: [
    './components/**/*.{js,vue,ts}',
    './layouts/**/*.vue',
    './pages/**/*.vue',
    './plugins/**/*.{js,ts}',
    './app.vue',
    './error.vue',
  ],
  theme: {
    extend: {
      colors: {
        // Brand - Fresh Eco Green (forest → leaf)
        brand: {
          50: '#f0fdf4',
          100: '#dcfce7',
          200: '#bbf7d0',
          300: '#86efac',
          400: '#4ade80',
          500: '#22c55e',
          600: '#16a34a',
          700: '#15803d',
          800: '#166534',
          900: '#14532d',
          950: '#052e16',
        },
        // Accent - Energetic Sunshine Orange (the "action" colour)
        sun: {
          50: '#fff7ed',
          100: '#ffedd5',
          200: '#fed7aa',
          300: '#fdba74',
          400: '#fb923c',
          500: '#f97316',
          600: '#ea580c',
          700: '#c2410c',
          800: '#9a3412',
          900: '#7c2d12',
        },
        // Ink - warm near-black for text (not pure grey/slate)
        ink: {
          DEFAULT: '#1c2b27',
          soft: '#3f4f4a',
          muted: '#697b75',
          faint: '#9bafa8',
        },
        // Surface - soft mint creams / paper tones for backgrounds
        sand: {
          50: '#fbfdfb',
          100: '#f4faf6',
          200: '#e9f5ed',
          300: '#d6ecdd',
          400: '#bfe0ca',
        },
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
      },
      fontSize: {
        '4xl': ['2.25rem', { lineHeight: '2.5rem', fontWeight: '800' }],
        '5xl': ['3rem', { lineHeight: '1.05', fontWeight: '800' }],
        '6xl': ['3.75rem', { lineHeight: '1', fontWeight: '800' }],
        '7xl': ['4.5rem', { lineHeight: '1', fontWeight: '800' }],
      },
      borderRadius: {
        '4xl': '2rem',
        '5xl': '2.75rem',
      },
      spacing: {
        '18': '4.5rem',
        '22': '5.5rem',
      },
      boxShadow: {
        'soft': '0 10px 40px -12px rgba(20, 83, 45, 0.18)',
        'lift': '0 24px 60px -18px rgba(20, 83, 45, 0.28)',
        'sun': '0 16px 40px -12px rgba(234, 88, 12, 0.45)',
        'ring': '0 0 0 4px rgba(34, 197, 94, 0.15)',
      },
      animation: {
        'fade-in': 'fadeIn 0.6s ease-in-out',
        'slide-up': 'slideUp 0.6s cubic-bezier(0.22, 1, 0.36, 1)',
        'slide-in-right': 'slideInRight 0.3s ease-out',
        'marquee': 'marquee 28s linear infinite',
        'float': 'float 6s ease-in-out infinite',
        'bob': 'bob 3s ease-in-out infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideInRight: {
          '0%': { opacity: '0', transform: 'translateX(100%)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        bob: {
          '0%, 100%': { transform: 'translateY(0) rotate(-2deg)' },
          '50%': { transform: 'translateY(-6px) rotate(2deg)' },
        },
      },
      backgroundImage: {
        'hero-mesh': 'radial-gradient(at 0% 0%, #dcfce7 0px, transparent 50%), radial-gradient(at 100% 0%, #ffedd5 0px, transparent 50%), radial-gradient(at 100% 100%, #d6ecdd 0px, transparent 50%)',
      },
    },
  },
  plugins: [],
} satisfies Config
