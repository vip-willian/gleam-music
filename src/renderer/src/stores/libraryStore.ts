import { create } from 'zustand'
import { MOCK_SONGS } from '@/mocks/songs'
import type { Song } from '@shared/types'

interface LibraryState {
  songs: Song[]
  query: string
  setQuery: (q: string) => void
  filteredSongs: () => Song[]
}

export const useLibraryStore = create<LibraryState>((set, get) => ({
  songs: MOCK_SONGS,
  query: '',
  setQuery: (q) => set({ query: q }),
  filteredSongs: () => {
    const q = get().query.trim().toLowerCase()
    if (!q) return get().songs
    return get().songs.filter(
      (s) =>
        s.title.toLowerCase().includes(q) ||
        s.artist.toLowerCase().includes(q) ||
        s.album.toLowerCase().includes(q),
    )
  },
}))
