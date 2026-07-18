/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/renderer/index.html', './src/renderer/src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        gleam: {
          bg: '#111111',
          panel: '#1a1a1a',
          elev: '#2a2a2a',
          text: '#f0ede8',
          muted: '#9a948d',
          dim: '#7a7570',
          faint: '#5a5550',
          gold: '#f5a623',
          goldSoft: '#F7C948',
          goldDeep: '#D48A1A',
          coral: '#e55a4b',
        },
      },
      fontFamily: {
        sans: ['Inter', 'PingFang SC', 'Microsoft YaHei', 'sans-serif'],
        mono: ['JetBrains Mono', 'ui-monospace', 'monospace'],
      },
      borderRadius: {
        window: '20px',
      },
      boxShadow: {
        window: '0 24px 80px rgba(0,0,0,0.9), 0 0 0 1px rgba(255,255,255,0.04)',
        goldRing: '0 0 0 2px rgba(245,166,35,0.15)',
      },
    },
  },
  plugins: [],
}
