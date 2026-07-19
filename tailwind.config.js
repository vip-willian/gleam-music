/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/renderer/index.html', './src/renderer/src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        gleam: {
          bg: 'var(--gleam-bg)',
          panel: 'var(--gleam-panel)',
          elev: 'var(--gleam-elev)',
          text: 'var(--gleam-text)',
          muted: 'var(--gleam-muted)',
          dim: 'var(--gleam-dim)',
          faint: 'var(--gleam-faint)',
          gold: 'var(--gleam-gold)',
          goldSoft: 'var(--gleam-gold-soft)',
          goldDeep: 'var(--gleam-gold-deep)',
          coral: 'var(--gleam-coral)',
          border: 'var(--gleam-border)',
        },
      },
      fontFamily: {
        sans: ['Inter', 'PingFang SC', 'Microsoft YaHei', 'sans-serif'],
        mono: ['JetBrains Mono', 'ui-monospace', 'monospace'],
      },
      borderRadius: {
        window: '20px',
        'gleam-sm': 'var(--gleam-radius-sm)',
        'gleam-md': 'var(--gleam-radius-md)',
        'gleam-pill': 'var(--gleam-radius-pill)',
      },
      boxShadow: {
        window: '0 24px 80px rgba(0,0,0,0.9), 0 0 0 1px rgba(255,255,255,0.04)',
        goldRing: '0 0 0 2px rgba(245,166,35,0.15)',
      },
      backgroundImage: {
        'gleam-gold': 'var(--gleam-gradient-gold)',
      },
      height: {
        'title-bar': 'var(--title-bar-h)',
        'player-bar': 'var(--player-bar-h)',
      },
      width: {
        sidebar: 'var(--sidebar-w)',
        'ai-panel': 'var(--ai-panel-w)',
      },
      minWidth: {
        sidebar: 'var(--sidebar-w)',
        'ai-panel': 'var(--ai-panel-w)',
      },
    },
  },
  plugins: [],
}
