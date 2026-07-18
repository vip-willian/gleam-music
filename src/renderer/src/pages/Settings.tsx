import { useState } from 'react'
import { DEFAULT_TOGGLE_SHORTCUT } from '@shared/constants'
import { Button } from '@/components/ui/Button'
import { getElectronAPI } from '@/services/electronAPI'

type QualityPref = 'flac' | '320k' | '128k'

export function SettingsPage() {
  const [quality, setQuality] = useState<QualityPref>('flac')
  const [autoLaunch, setAutoLaunch] = useState(true)
  const [startMinimized, setStartMinimized] = useState(true)
  const [shortcutHint, setShortcutHint] = useState(DEFAULT_TOGGLE_SHORTCUT)

  async function onChangeShortcut(): Promise<void> {
    const api = getElectronAPI()
    const next = DEFAULT_TOGGLE_SHORTCUT
    if (api) {
      await api.setGlobalShortcut(next)
    }
    setShortcutHint(next)
  }

  return (
    <div>
      <div className="mb-[18px]">
        <h2 className="text-xl font-semibold tracking-tight text-gleam-text">⚙ 设置</h2>
      </div>

      <section className="mb-3.5 rounded-xl border border-white/[0.04] bg-gleam-panel px-5 py-[18px]">
        <div className="mb-2.5 text-[13px] font-medium text-gleam-muted">📂 本地音乐目录</div>
        <div className="mb-2 flex flex-wrap items-center gap-3 text-sm">
          <span className="min-w-[120px] flex-1 rounded-lg bg-gleam-bg px-3.5 py-1.5 text-[13px] text-gleam-muted">
            /Users/username/Music
          </span>
          <Button>浏览...</Button>
          <button type="button" className="text-gleam-faint">
            ✕
          </button>
        </div>
        <div className="mb-2.5 flex flex-wrap items-center gap-3 text-sm">
          <span className="min-w-[120px] flex-1 rounded-lg bg-gleam-bg px-3.5 py-1.5 text-[13px] text-gleam-muted">
            /Users/username/Downloads/Music
          </span>
          <Button>浏览...</Button>
          <button type="button" className="text-gleam-faint">
            ✕
          </button>
        </div>
        <Button variant="primary">＋ 添加目录</Button>
      </section>

      <section className="mb-3.5 rounded-xl border border-white/[0.04] bg-gleam-panel px-5 py-[18px]">
        <div className="mb-2.5 text-[13px] font-medium text-gleam-muted">🎵 音质优先级</div>
        <div className="flex flex-col gap-2 text-sm text-gleam-text">
          {(
            [
              ['flac', '无损优先 (FLAC/WAV)'],
              ['320k', '高品质优先 (320k)'],
              ['128k', '流畅优先 (128k)'],
            ] as const
          ).map(([value, label]) => (
            <label
              key={value}
              className={`flex cursor-pointer items-center gap-2 ${quality === value ? 'text-gleam-text' : 'text-gleam-muted'}`}
            >
              <input
                type="radio"
                name="quality"
                className="accent-[#f5a623]"
                checked={quality === value}
                onChange={() => setQuality(value)}
              />
              {label}
            </label>
          ))}
        </div>
      </section>

      <section className="mb-3.5 rounded-xl border border-white/[0.04] bg-gleam-panel px-5 py-[18px]">
        <div className="mb-2.5 text-[13px] font-medium text-gleam-muted">⌨️ 全局快捷键</div>
        <div className="flex flex-wrap items-center gap-3">
          <span className="font-mono text-sm text-gleam-text">{shortcutHint}</span>
          <Button onClick={() => void onChangeShortcut()}>更改</Button>
        </div>
      </section>

      <section className="mb-3.5 rounded-xl border border-white/[0.04] bg-gleam-panel px-5 py-[18px]">
        <div className="mb-2.5 text-[13px] font-medium text-gleam-muted">⚙️ 启动行为</div>
        <div className="flex flex-col gap-2 text-sm text-gleam-text">
          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              className="accent-[#f5a623]"
              checked={autoLaunch}
              onChange={(e) => setAutoLaunch(e.target.checked)}
            />
            开机自启动
          </label>
          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              className="accent-[#f5a623]"
              checked={startMinimized}
              onChange={(e) => setStartMinimized(e.target.checked)}
            />
            启动时最小化到托盘
          </label>
        </div>
      </section>

      <section className="rounded-xl border border-white/[0.02] bg-gleam-panel px-5 py-[18px]">
        <div className="text-[13px] text-gleam-dim">关于 拾光 · Gleam  v0.1.0</div>
        <div className="mt-1.5 text-[13px] text-gleam-faint">appId: com.gleam.sonicapture</div>
        <div className="mt-1.5 flex gap-4 text-[13px] text-gleam-faint">
          <span>📋 反馈</span>
          <span>📄 更新日志</span>
        </div>
      </section>
    </div>
  )
}
