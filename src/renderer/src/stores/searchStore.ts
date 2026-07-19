import { create } from 'zustand'
import { MOCK_SEARCH_RESULTS } from '@/mocks/songs'
import type { Song } from '@shared/types'

interface SearchState {
  query: string
  results: Song[]
  resolvingId: string | null
  stubMessage: string | null
  setQuery: (q: string) => void
  startResolveStub: (songId: string) => void
  clearStubMessage: () => void
}

export const useSearchStore = create<SearchState>((set) => ({
  query: '晴天',
  results: MOCK_SEARCH_RESULTS,
  resolvingId: 's5',
  stubMessage: null,
  setQuery: (q) => set({ query: q }),
  startResolveStub: (songId) =>
    set({
      resolvingId: songId,
      stubMessage: '【stub】音源解析尚未接入，仅展示追光中状态',
    }),
  clearStubMessage: () => set({ stubMessage: null }),
}))
