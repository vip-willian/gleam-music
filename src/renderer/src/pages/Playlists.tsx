import { usePlaylistStore } from '@/stores/playlistStore'

export function PlaylistsPage() {
  const playlists = usePlaylistStore((s) => s.playlists)

  return (
    <div>
      <div className="mb-[18px] flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-xl font-semibold tracking-tight text-gleam-text">
          ⭐ 光集 <span className="text-[13px] font-normal text-gleam-muted">你的音乐收藏</span>
        </h2>
        <span className="text-[13px] text-gleam-muted">＋ 新建歌单</span>
      </div>

      <div className="mt-1.5 grid grid-cols-[repeat(auto-fill,minmax(150px,1fr))] gap-4">
        {playlists.map((pl) => (
          <div
            key={pl.id}
            className="cursor-default rounded-xl border border-white/[0.04] bg-gleam-panel px-3 pb-3 pt-3.5 transition-colors hover:border-gleam-gold/20"
          >
            <div className="mb-2.5 flex aspect-square items-center justify-center rounded-lg bg-[#2a2a2a] text-[28px] text-gleam-faint">
              {pl.coverEmoji}
            </div>
            <div className="text-sm font-medium text-gleam-text">{pl.name}</div>
            <div className="mt-0.5 text-xs text-gleam-dim">{pl.trackCount} 首</div>
          </div>
        ))}
      </div>
    </div>
  )
}
