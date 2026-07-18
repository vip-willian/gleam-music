export const WINDOW_DEFAULT = { width: 1300, height: 820 } as const
export const WINDOW_MIN = { width: 960, height: 600 } as const
export const SPLASH_MS = 2200
export const TITLE_BAR_H = 56
export const SIDEBAR_W = 220
export const SIDEBAR_COLLAPSED_W = 60
export const AI_PANEL_W = 280
export const PLAYER_BAR_H = 68
export const DEFAULT_TOGGLE_SHORTCUT = 'CommandOrControl+Shift+G'

export const ROUTES = {
  library: '/',
  search: '/search',
  playlists: '/playlists',
  daily: '/daily',
  settings: '/settings',
} as const
