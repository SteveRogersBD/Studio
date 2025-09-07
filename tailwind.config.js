/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        inter: ['Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        background: '#0B0B0B',
        foreground: '#FFFFFF',
        card: '#1E1E1E',
        'card-elevated': '#242424',
        border: '#2B2B2B',
        'text-primary': '#FFFFFF',
        'text-secondary': '#B3B3B3',
        'neon-teal': '#00F5A0',
        'neon-aqua': '#00D9F5',
        'neon-purple': '#9D50BB',
        'neon-pink': '#E838F0',
        'neon-orange': '#FF6A00',
        'neon-yellow': '#FFD700',
        'neon-green': '#1DB954',
        'neon-cyan': '#27C0FF',
      },
      spacing: {
        '18': '4.5rem',
        '88': '22rem',
        '112': '28rem',
        '128': '32rem',
      },
      minHeight: {
        'screen-safe': 'calc(100vh - 4rem)',
      },
      animation: {
        'pulse-glow': 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
    },
  },
  plugins: [],
};