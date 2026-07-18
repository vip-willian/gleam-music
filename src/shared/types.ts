export type Quality = 'FLAC' | '320k' | '128k'

export interface Song {
  id: string
  title: string
  artist: string
  album: string
  durationSec: number
  quality: Quality
  coverUrl?: string
  source?: string
}

export interface Playlist {
  id: string
  name: string
  trackCount: number
  coverIcon?: 'heart' | 'moon' | 'music' | 'layers' | 'library' | 'globe'
}

export interface DailyItem {
  id: string
  title: string
  artist: string
  reason: string
  coverUrl?: string
}

export type AppRoute = 'library' | 'search' | 'playlists' | 'daily' | 'settings'

export interface ElectronAPI {
  scanLibrary: () => Promise<{ ok: true; scanned: number }>
  getLibrary: () => Promise<Song[]>
  resolveSong: (songId: string) => Promise<{ ok: false; reason: 'stub' }>
  play: (songId: string) => Promise<{ ok: false; reason: 'stub' }>
  pause: () => Promise<{ ok: false; reason: 'stub' }>
  minimizeWindow: () => Promise<void>
  maximizeWindow: () => Promise<void>
  closeWindow: () => Promise<void>
  toggleWindow: () => Promise<void>
  setGlobalShortcut: (accelerator: string) => Promise<{ ok: boolean }>
  aiChat: (prompt: string) => Promise<{ ok: false; reason: 'stub'; reply: string }>
}
