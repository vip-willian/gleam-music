import { create } from 'zustand'
import type { AppRoute } from '@shared/types'

interface UiState {
  splashDone: boolean
  sidebarCollapsed: boolean
  aiPanelOpen: boolean
  activeRoute: AppRoute
  narrowMode: boolean
  setSplashDone: (v: boolean) => void
  toggleSidebar: () => void
  setAiPanelOpen: (v: boolean) => void
  setActiveRoute: (r: AppRoute) => void
  setNarrowMode: (v: boolean) => void
}

export const useUiStore = create<UiState>((set) => ({
  splashDone: false,
  sidebarCollapsed: false,
  aiPanelOpen: true,
  activeRoute: 'library',
  narrowMode: false,
  setSplashDone: (v) => set({ splashDone: v }),
  toggleSidebar: () => set((s) => ({ sidebarCollapsed: !s.sidebarCollapsed })),
  setAiPanelOpen: (v) => set({ aiPanelOpen: v }),
  setActiveRoute: (r) => set({ activeRoute: r }),
  setNarrowMode: (v) => set({ narrowMode: v }),
}))
