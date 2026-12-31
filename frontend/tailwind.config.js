/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['JetBrains Mono', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      colors: {
        industrial: {
          950: '#0a0b0d',
          900: '#101216',
          850: '#14171c',
          800: '#191d24',
          750: '#1f242d',
          700: '#272d38',
          600: '#353d4b',
        },
        amberx: {
          400: '#fbbf24',
          500: '#f59e0b',
          600: '#d97706',
        },
        orangex: {
          400: '#fb923c',
          500: '#f97316',
          600: '#ea580c',
        },
      },
      boxShadow: {
        panel: '0 4px 20px -4px rgba(0, 0, 0, 0.55)',
        'glow-orange': '0 0 18px -4px rgba(249, 115, 22, 0.45)',
        'glow-green': '0 0 12px -2px rgba(34, 197, 94, 0.5)',
        'glow-red': '0 0 12px -2px rgba(239, 68, 68, 0.5)',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0', transform: 'translateY(4px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        'fade-in': 'fadeIn 0.25s ease-out forwards',
      },
    },
  },
  plugins: [],
};
