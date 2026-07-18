import { create } from 'zustand'
import type { Song } from '@shared/types'
import { MOCK_SONGS } from '@/mocks/songs'

interface PlayerState {
  current: Song | null
  playingVisual: boolean
  positionRatio: number
  queueOpen: boolean
  setCurrent: (song: Song | null) => void
  setQueueOpen: (v: boolean) => void
  setPositionRatio: (r: number) => void
  togglePlayingVisual: () => void
}

export const usePlayerStore = create<PlayerState>((set) => ({
  current: MOCK_SONGS[0] ?? null,
  playingVisual: false,
  positionRatio: 0.34,
  queueOpen: false,
  setCurrent: (song) => set({ current: song }),
  setQueueOpen: (v) => set({ queueOpen: v }),
  setPositionRatio: (r) => set({ positionRatio: Math.min(1, Math.max(0, r)) }),
  togglePlayingVisual: () => set((s) => ({ playingVisual: !s.playingVisual })),
}))
