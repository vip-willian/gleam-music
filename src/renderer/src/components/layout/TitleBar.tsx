import { Logo } from '../brand/Logo'
import { useUiStore } from '@/stores/uiStore'
import { getElectronAPI } from '@/services/electronAPI'

export function TitleBar() {
  const setAiPanelOpen = useUiStore((s) => s.setAiPanelOpen)
  const aiPanelOpen = useUiStore((s) => s.aiPanelOpen)
  const api = getElectronAPI()

  return (
    <header className="flex h-[64px] min-h-[64px] select-none items-center gap-4 border-b border-white/[0.04] bg-gleam-panel px-6 pl-5 [-webkit-app-region:drag]">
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

      <div className="flex items-center gap-3.5 rounded-xl border border-white/[0.04] bg-white/[0.02] px-4 py-1.5 pl-2.5">
        <Logo size={48} />
        <div>
          <div className="text-[22px] font-bold leading-tight tracking-wide text-gleam-text">
            拾光 · <em className="not-italic text-gleam-gold">Gleam</em>
          </div>
          <small className="block text-[10px] font-normal tracking-[1.2px] text-gleam-dim">
            拾起每一刻发光的旋律
          </small>
        </div>
      </div>

      <div className="flex-1" />

      <button
        type="button"
        className="flex items-center gap-1 rounded-full border border-white/[0.04] bg-white/[0.03] px-3.5 py-1 text-[13px] text-gleam-faint [-webkit-app-region:no-drag]"
        onClick={() => setAiPanelOpen(!aiPanelOpen)}
        aria-pressed={aiPanelOpen}
      >
        <span className="text-gleam-gold">⚡</span> 灵光
      </button>
    </header>
  )
}
