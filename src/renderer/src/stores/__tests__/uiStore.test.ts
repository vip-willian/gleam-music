import { beforeEach, describe, expect, it } from 'vitest'
import { useUiStore } from '../uiStore'

describe('uiStore', () => {
  beforeEach(() => {
    useUiStore.setState({
      splashDone: false,
      sidebarCollapsed: false,
      aiPanelOpen: true,
      activeRoute: 'library',
      narrowMode: false,
    })
  })

  it('marks splash done', () => {
    useUiStore.getState().setSplashDone(true)
    expect(useUiStore.getState().splashDone).toBe(true)
  })

  it('toggles sidebar collapsed', () => {
    useUiStore.getState().toggleSidebar()
    expect(useUiStore.getState().sidebarCollapsed).toBe(true)
  })

  it('opens and closes ai panel', () => {
    useUiStore.getState().setAiPanelOpen(false)
    expect(useUiStore.getState().aiPanelOpen).toBe(false)
  })
})
