import { useEffect } from 'react'
import { Outlet } from 'react-router-dom'
import { useMediaQuery } from '@/hooks/useMediaQuery'
import { useUiStore } from '@/stores/uiStore'
import { Splash } from './Splash'
import { TitleBar } from './TitleBar'
import { Sidebar } from './Sidebar'
import { AIPanel } from '@/components/ai/AIPanel'
import { PlayerBar } from '@/components/player/PlayerBar'
import { QueueDrawer } from '@/components/player/QueueDrawer'

export function AppShell() {
  const aiPanelOpen = useUiStore((s) => s.aiPanelOpen)
  const isCompact = useMediaQuery('(max-width: 860px)')
  const setNarrowMode = useUiStore((s) => s.setNarrowMode)
  const setAiPanelOpen = useUiStore((s) => s.setAiPanelOpen)

  useEffect(() => {
    setNarrowMode(isCompact)
    if (isCompact) setAiPanelOpen(false)
  }, [isCompact, setNarrowMode, setAiPanelOpen])

  return (
    <div className="relative flex h-screen w-screen flex-col overflow-hidden bg-gleam-bg text-gleam-text">
      <Splash />
      <TitleBar />
      <div className="flex min-h-0 flex-1 overflow-hidden">
        <Sidebar />
        <main className="min-w-0 flex-1 overflow-y-auto bg-gleam-bg px-7 pb-4 pt-[22px]">
          <Outlet />
        </main>
        {aiPanelOpen && !isCompact ? <AIPanel /> : null}
      </div>
      <div className="relative">
        <QueueDrawer />
        <PlayerBar />
      </div>
    </div>
  )
}
