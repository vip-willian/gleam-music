import { useState } from 'react'
import { DEFAULT_TOGGLE_SHORTCUT } from '@shared/constants'
import { Button } from '@/components/ui/Button'
import {
  IconAudio,
  IconCheck,
  IconClose,
  IconEdit,
  IconFolder,
  IconLibrary,
  IconPlus,
  IconSettings,
} from '@/components/ui/Icons'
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
        <h2 className="flex items-center gap-2 text-xl font-semibold tracking-tight text-gleam-text">
          <IconSettings size={22} className="text-gleam-gold" /> 设置
        </h2>
      </div>

      <section className="mb-3.5 rounded-xl border border-white/[0.04] bg-gleam-panel px-5 py-[18px]">
        <div className="mb-2.5 flex items-center gap-1.5 text-[13px] font-medium text-gleam-muted">
          <IconLibrary size={16} /> 本地音乐目录
        </div>
        <div className="mb-2 flex flex-wrap items-center gap-3 text-sm">
          <span className="min-w-[120px] flex-1 rounded-lg bg-gleam-bg px-3.5 py-1.5 text-[13px] text-gleam-muted">
            /Users/username/Music
          </span>
          <Button className="inline-flex items-center gap-1">
            <IconFolder size={14} /> 浏览...
          </Button>
          <button type="button" className="text-gleam-faint" aria-label="移除目录">
            <IconClose size={16} />
          </button>
        </div>
        <div className="mb-2.5 flex flex-wrap items-center gap-3 text-sm">
          <span className="min-w-[120px] flex-1 rounded-lg bg-gleam-bg px-3.5 py-1.5 text-[13px] text-gleam-muted">
            /Users/username/Downloads/Music
          </span>
          <Button className="inline-flex items-center gap-1">
            <IconFolder size={14} /> 浏览...
          </Button>
          <button type="button" className="text-gleam-faint" aria-label="移除目录">
            <IconClose size={16} />
          </button>
        </div>
        <Button variant="primary" className="inline-flex items-center gap-1">
          <IconPlus size={14} /> 添加目录
        </Button>
      </section>

      <section className="mb-3.5 rounded-xl border border-white/[0.04] bg-gleam-panel px-5 py-[18px]">
        <div className="mb-2.5 flex items-center gap-1.5 text-[13px] font-medium text-gleam-muted">
          <IconAudio size={16} /> 音质优先级
        </div>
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
        <div className="mb-2.5 flex items-center gap-1.5 text-[13px] font-medium text-gleam-muted">
          <IconSettings size={16} /> 全局快捷键
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <span className="font-mono text-sm text-gleam-text">{shortcutHint}</span>
          <Button className="inline-flex items-center gap-1" onClick={() => void onChangeShortcut()}>
            <IconEdit size={14} /> 更改
          </Button>
        </div>
      </section>

      <section className="mb-3.5 rounded-xl border border-white/[0.04] bg-gleam-panel px-5 py-[18px]">
        <div className="mb-2.5 flex items-center gap-1.5 text-[13px] font-medium text-gleam-muted">
          <IconSettings size={16} /> 启动行为
        </div>
        <div className="flex flex-col gap-2 text-sm text-gleam-text">
          <label className="flex items-center gap-2">
            <span className="flex h-4 w-4 items-center justify-center rounded border-2 border-[#3a3a3a]">
              {autoLaunch ? <IconCheck size={12} className="text-gleam-gold" /> : null}
            </span>
            <input
              type="checkbox"
              className="sr-only"
              checked={autoLaunch}
              onChange={(e) => setAutoLaunch(e.target.checked)}
            />
            开机自启动
          </label>
          <label className="flex items-center gap-2">
            <span className="flex h-4 w-4 items-center justify-center rounded border-2 border-[#3a3a3a]">
              {startMinimized ? <IconCheck size={12} className="text-gleam-gold" /> : null}
            </span>
            <input
              type="checkbox"
              className="sr-only"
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
      </section>
    </div>
  )
}
