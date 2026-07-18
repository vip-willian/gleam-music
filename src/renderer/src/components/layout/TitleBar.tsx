import { Logo } from '../brand/Logo'
import { IconSpark } from '../ui/Icons'
import { useUiStore } from '@/stores/uiStore'
import { getElectronAPI } from '@/services/electronAPI'

export function TitleBar() {
  const setAiPanelOpen = useUiStore((s) => s.setAiPanelOpen)
  const aiPanelOpen = useUiStore((s) => s.aiPanelOpen)
  const api = getElectronAPI()

  return (
    <header className="flex h-[60px] min-h-[60px] select-none items-center gap-3 border-b border-white/[0.04] bg-gleam-panel px-5 pl-4 [-webkit-app-region:drag]">
      <div className="mr-1 flex items-center gap-2 [-webkit-app-region:no-drag]" aria-label="窗口控制">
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

      <div className="flex items-center gap-3 rounded-[10px] border border-white/[0.04] bg-white/[0.02] py-1 pl-2 pr-3.5">
        <Logo size={42} />
        <div>
          <div className="text-lg font-bold leading-tight tracking-wide text-gleam-text">
            <strong>拾光</strong> · <em className="not-italic text-gleam-gold">Gleam</em>
          </div>
          <small className="block text-[9px] font-normal tracking-[1px] text-gleam-dim">
            拾起每一刻发光的旋律
          </small>
        </div>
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
