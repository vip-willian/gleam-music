import { useEffect } from 'react'
import { MOCK_SONGS, formatDuration } from '@/mocks/songs'
import { usePlayerStore } from '@/stores/playerStore'
import { IconClose } from '@/components/ui/Icons'

export function QueueDrawer() {
  const open = usePlayerStore((s) => s.queueOpen)
  const current = usePlayerStore((s) => s.current)
  const setQueueOpen = usePlayerStore((s) => s.setQueueOpen)
  const setCurrent = usePlayerStore((s) => s.setCurrent)

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setQueueOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, setQueueOpen])

  if (!open) return null

  return (
    <div className="absolute bottom-[76px] right-4 z-40 w-[320px] overflow-hidden rounded-xl border border-white/[0.06] bg-gleam-panel shadow-[0_16px_48px_rgba(0,0,0,0.55)]">
      <div className="flex items-center justify-between border-b border-white/[0.04] px-4 py-3">
        <h3 className="text-sm font-semibold text-gleam-text">播放队列</h3>
        <button
          type="button"
          className="text-gleam-faint hover:text-gleam-muted"
          onClick={() => setQueueOpen(false)}
          aria-label="关闭队列"
        >
          <IconClose size={18} />
        </button>
      </div>
      <ul className="max-h-[360px] overflow-y-auto py-1">
        {MOCK_SONGS.map((song, i) => {
          const active = current?.id === song.id
          return (
            <li key={song.id}>
              <button
                type="button"
                className={`flex w-full items-center gap-3 px-4 py-2 text-left text-[13px] hover:bg-white/[0.03] ${
                  active ? 'text-gleam-gold' : 'text-gleam-text'
                }`}
                onClick={() => setCurrent(song)}
              >
                <span className="w-5 text-center text-gleam-faint">{i + 1}</span>
                <span className="min-w-0 flex-1 truncate font-medium">{song.title}</span>
                <span className="truncate text-gleam-dim">{song.artist}</span>
                <span className="font-mono text-xs text-gleam-faint">
                  {formatDuration(song.durationSec)}
                </span>
              </button>
            </li>
          )
        })}
      </ul>
    </div>
  )
}
