import { create } from 'zustand'
import { MOCK_PLAYLISTS } from '@/mocks/playlists'
import { MOCK_DAILY, type DailyMock } from '@/mocks/daily'
import type { Playlist } from '@shared/types'

function shuffle<T>(items: T[]): T[] {
  const next = [...items]
  for (let i = next.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[next[i], next[j]] = [next[j], next[i]]
  }
  return next
}

interface PlaylistState {
  playlists: Playlist[]
  daily: DailyMock[]
  reshuffleDaily: () => void
}

export const usePlaylistStore = create<PlaylistState>((set) => ({
  playlists: MOCK_PLAYLISTS,
  daily: MOCK_DAILY,
  reshuffleDaily: () => set((s) => ({ daily: shuffle(s.daily) })),
}))
