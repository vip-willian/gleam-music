import { IconSpark } from '../ui/Icons'
import { useUiStore } from '@/stores/uiStore'
import { getElectronAPI } from '@/services/electronAPI'

/** 标题栏：仅窗控 + 拖拽 + 灵光。勿把设计稿 brand chip（Logo/品名/副标）加回来——品牌在侧栏/Splash。 */
export function TitleBar() {
  const setAiPanelOpen = useUiStore((s) => s.setAiPanelOpen)
  const aiPanelOpen = useUiStore((s) => s.aiPanelOpen)
  const api = getElectronAPI()

  return (
    <header className="flex h-10 min-h-10 select-none items-center gap-3 border-b border-white/[0.04] bg-gleam-panel px-4 pl-3.5 [-webkit-app-region:drag]">
      <div className="flex items-center gap-2 [-webkit-app-region:no-drag]" aria-label="窗口控制">
        <button
          type="button"
          className="inline-block h-3 w-3 rounded-full bg-[#e55a4b]"
          aria-label="关闭"
          onClick={() => void api?.closeWindow()}
        />
        <button
          type="button"
          className="inline-block h-3 w-3 rounded-full bg-[#e5c04b]"
          aria-label="最小化"
          onClick={() => void api?.minimizeWindow()}
        />
        <button
          type="button"
          className="inline-block h-3 w-3 rounded-full bg-[#50c04b]"
          aria-label="最大化"
          onClick={() => void api?.maximizeWindow()}
        />
      </div>

      <div className="flex-1" />

      <button
        type="button"
        className="flex items-center gap-1.5 rounded-full border border-white/[0.04] bg-white/[0.03] px-3.5 py-1 text-xs text-gleam-faint [-webkit-app-region:no-drag]"
        onClick={() => setAiPanelOpen(!aiPanelOpen)}
        aria-pressed={aiPanelOpen}
      >
        <IconSpark size={14} className="text-gleam-gold" />
        灵光
      </button>
    </header>
  )
}
