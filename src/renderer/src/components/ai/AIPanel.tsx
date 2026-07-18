import { useState } from 'react'
import { AI_PRESET_TAGS, MOCK_AI_MESSAGES, type AiMessage } from '@/mocks/aiChat'
import { SongCard } from '@/components/ui/SongCard'
import { useUiStore } from '@/stores/uiStore'
import { getElectronAPI } from '@/services/electronAPI'

export function AIPanel() {
  const setAiPanelOpen = useUiStore((s) => s.setAiPanelOpen)
  const [messages, setMessages] = useState<AiMessage[]>(MOCK_AI_MESSAGES)
  const [draft, setDraft] = useState('')
  const [sending, setSending] = useState(false)

  async function send(text: string): Promise<void> {
    const trimmed = text.trim()
    if (!trimmed || sending) return
    setSending(true)
    setMessages((prev) => [...prev, { id: `u-${Date.now()}`, kind: 'user', text: trimmed }])
    setDraft('')
    try {
      const api = getElectronAPI()
      const res = api ? await api.aiChat(trimmed) : { reply: '【stub】灵光离线占位回复' }
      setMessages((prev) => [
        ...prev,
        { id: `a-${Date.now()}`, kind: 'ai', text: res.reply },
      ])
    } finally {
      setSending(false)
    }
  }

  return (
    <aside className="flex h-full w-[280px] min-w-[280px] flex-col border-l border-white/[0.04] bg-gleam-panel">
      <div className="flex items-center justify-between border-b border-white/[0.04] px-4 py-3">
        <h3 className="text-base font-semibold text-gleam-text">
          <span className="mr-1.5 text-gleam-gold">⚡</span>灵光
        </h3>
        <button
          type="button"
          className="text-lg text-gleam-faint hover:text-gleam-muted"
          onClick={() => setAiPanelOpen(false)}
          aria-label="关闭灵光"
        >
          ✕
        </button>
      </div>

      <div className="flex min-h-0 flex-1 flex-col gap-3 overflow-y-auto px-3.5 py-3">
        {messages.map((msg) =>
          msg.kind === 'user' ? (
            <div
              key={msg.id}
              className="ml-6 whitespace-pre-wrap rounded-2xl rounded-tr-sm bg-[rgba(245,166,35,0.14)] px-3 py-2 text-[13px] text-gleam-text"
            >
              {msg.text}
            </div>
          ) : (
            <div
              key={msg.id}
              className="mr-4 whitespace-pre-wrap rounded-2xl rounded-tl-sm bg-[#242424] px-3 py-2 text-[13px] text-gleam-text"
            >
              {msg.text}
              {msg.songs?.length ? (
                <div className="mt-2 flex flex-col gap-1.5">
                  {msg.songs.map((song) => (
                    <SongCard key={song.id} song={song} />
                  ))}
                  <div className="mt-1 text-[13px] text-gleam-muted">✨ 还有更多，继续聊～</div>
                </div>
              ) : null}
            </div>
          ),
        )}
      </div>

      <div className="flex flex-wrap gap-1.5 px-3.5 pb-2">
        {AI_PRESET_TAGS.map((tag) => (
          <button
            key={tag}
            type="button"
            className="rounded-full border border-white/[0.06] bg-white/[0.02] px-2.5 py-1 text-[11px] text-gleam-dim hover:border-gleam-gold/25 hover:text-gleam-muted"
            onClick={() => setDraft(tag.replace(/^[^\s]+\s/, ''))}
          >
            {tag}
          </button>
        ))}
      </div>

      <div className="flex items-center gap-2 border-t border-white/[0.04] px-3 py-2.5">
        <input
          className="min-w-0 flex-1 rounded-lg border border-white/[0.06] bg-gleam-bg px-3 py-2 text-[13px] text-gleam-text outline-none placeholder:text-gleam-faint focus:border-gleam-gold"
          placeholder="输入你想听的..."
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') void send(draft)
          }}
        />
        <button
          type="button"
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gleam-gold text-sm font-semibold text-gleam-bg disabled:opacity-50"
          disabled={sending}
          onClick={() => void send(draft)}
          aria-label="发送"
        >
          ➤
        </button>
      </div>
    </aside>
  )
}
