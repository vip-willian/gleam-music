import { useState } from 'react'
import { AI_PRESET_TAGS, MOCK_AI_MESSAGES, type AiMessage } from '@/mocks/aiChat'
import { SongCard } from '@/components/ui/SongCard'
import { IconClose, IconSend, IconSpark } from '@/components/ui/Icons'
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
      setMessages((prev) => [...prev, { id: `a-${Date.now()}`, kind: 'ai', text: res.reply }])
    } finally {
      setSending(false)
    }
  }

  return (
    <aside className="flex h-full w-[280px] min-w-[280px] flex-col border-l border-white/[0.04] bg-[rgba(20,20,20,0.85)] px-4 pb-3 pt-4 backdrop-blur-[20px]">
      <div className="mb-3.5 flex items-center justify-between">
        <h3 className="flex items-center gap-1.5 text-base font-semibold text-gleam-text">
          <IconSpark size={18} className="text-gleam-gold" /> 灵光
        </h3>
        <button
          type="button"
          className="text-gleam-faint hover:text-gleam-muted"
          onClick={() => setAiPanelOpen(false)}
          aria-label="关闭灵光"
        >
          <IconClose size={18} />
        </button>
      </div>

      <div className="flex min-h-0 flex-1 flex-col gap-3 overflow-y-auto pr-1">
        {messages.map((msg) =>
          msg.kind === 'user' ? (
            <div
              key={msg.id}
              className="ml-auto max-w-[92%] whitespace-pre-wrap rounded-2xl rounded-br-sm bg-[#2a2a2a] px-3.5 py-2.5 text-sm leading-relaxed text-gleam-text"
            >
              {msg.text}
            </div>
          ) : (
            <div
              key={msg.id}
              className="mr-auto max-w-[92%] whitespace-pre-wrap rounded-2xl rounded-bl-sm border border-gleam-gold/10 bg-gleam-panel px-3.5 py-2.5 text-sm leading-relaxed text-gleam-text"
            >
              {msg.text}
              {msg.songs?.length ? (
                <div className="mt-2 flex flex-col gap-1.5">
                  {msg.songs.map((song) => (
                    <SongCard key={song.id} song={song} />
                  ))}
                  <div className="mt-1 text-[13px] text-gleam-muted">还有更多，继续聊～</div>
                </div>
              ) : null}
            </div>
          ),
        )}
      </div>

      <div className="my-2.5 flex flex-wrap gap-1.5">
        {AI_PRESET_TAGS.map((tag) => (
          <button
            key={tag}
            type="button"
            className="rounded-full border border-gleam-gold/10 bg-gleam-gold/10 px-3.5 py-1 text-xs text-gleam-gold hover:bg-gleam-gold/20"
            onClick={() => setDraft(tag)}
          >
            {tag}
          </button>
        ))}
      </div>

      <div className="mt-auto flex items-center gap-2 rounded-xl border border-white/[0.04] bg-gleam-panel py-1 pl-3.5 pr-1">
        <input
          className="min-w-0 flex-1 bg-transparent py-2 text-sm text-gleam-text outline-none placeholder:text-gleam-faint"
          placeholder="输入你想听的..."
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') void send(draft)
          }}
        />
        <button
          type="button"
          className="inline-flex items-center gap-1 rounded-lg bg-gleam-gold px-3.5 py-1.5 text-sm font-semibold text-gleam-bg disabled:opacity-50"
          disabled={sending}
          onClick={() => void send(draft)}
        >
          <IconSend size={16} /> 发送
        </button>
      </div>
    </aside>
  )
}
