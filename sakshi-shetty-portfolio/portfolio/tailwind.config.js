/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        paper: '#FAFAF7',
        ink: '#14181F',
        navy: {
          DEFAULT: '#1B2A4A',
          light: '#2A3E63',
        },
        slate: {
          soft: '#6B7280',
        },
        amber: {
          signal: '#E8A33D',
          bright: '#F2B759',
        },
        line: '#E4E4DF',
        dark: {
          bg: '#0F1115',
          surface: '#171A20',
          border: '#2A2E37',
          text: '#ECEDEE',
          muted: '#9AA0AC',
        },
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'sans-serif'],
        body: ['"Inter"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      backgroundImage: {
        'grid-light': 'linear-gradient(#E4E4DF 1px, transparent 1px), linear-gradient(90deg, #E4E4DF 1px, transparent 1px)',
        'grid-dark': 'linear-gradient(#2A2E37 1px, transparent 1px), linear-gradient(90deg, #2A2E37 1px, transparent 1px)',
      },
      animation: {
        blink: 'blink 1s step-end infinite',
      },
      keyframes: {
        blink: {
          '0%, 100%': { opacity: 1 },
          '50%': { opacity: 0 },
        },
      },
    },
  },
  plugins: [],
}
