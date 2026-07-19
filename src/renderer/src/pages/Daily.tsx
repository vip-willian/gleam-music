import { IconClock, IconPlay, IconRefresh } from '@/components/ui/Icons'
import { usePlaylistStore } from '@/stores/playlistStore'

export function DailyPage() {
  const daily = usePlaylistStore((s) => s.daily)
  const reshuffleDaily = usePlaylistStore((s) => s.reshuffleDaily)

  return (
    <div>
      <div className="mb-[18px] flex flex-wrap items-center justify-between gap-3">
        <h2 className="flex items-center gap-2 text-xl font-semibold tracking-tight text-gleam-text">
          <IconClock size={22} className="text-gleam-gold" />
          晨光{' '}
          <span className="text-[13px] font-normal text-gleam-muted">
            2026年1月16日 · 为你拾取了 24 束光
          </span>
        </h2>
        <button
          type="button"
          className="inline-flex items-center gap-1 text-[13px] text-gleam-gold"
          onClick={reshuffleDaily}
        >
          <IconRefresh size={16} /> 换一批
        </button>
      </div>

      <div className="mt-1.5 grid grid-cols-[repeat(auto-fill,minmax(260px,1fr))] gap-3">
        {daily.map((item) => (
          <div
            key={item.id}
            className="flex cursor-default items-center gap-3 rounded-[10px] border border-white/[0.04] bg-gleam-panel py-2.5 pl-2.5 pr-3.5 transition-colors hover:border-gleam-gold/15"
          >
            <div
              className="h-11 w-11 shrink-0 rounded-md"
              style={{ background: item.coverBg }}
              aria-hidden
            />
            <div className="min-w-0 flex-1">
              <div className="truncate text-sm font-medium text-gleam-text">{item.title}</div>
              <div className="text-xs text-gleam-muted">{item.artist}</div>
              <span className="mt-0.5 inline-block rounded-full border border-gleam-gold/15 px-2.5 py-px text-[11px] text-gleam-gold">
                {item.reason}
              </span>
            </div>
            <button
              type="button"
              className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-gleam-gold/10 text-gleam-gold"
              aria-label={`播放 ${item.title}`}
            >
              <IconPlay size={14} />
            </button>
          </div>
        ))}
      </div>
      <div className="mt-3.5 inline-flex items-center gap-1.5 text-[13px] text-gleam-dim">
        <IconPlay size={16} /> 播放全部 · 共 24 首
      </div>
    </div>
  )
}
