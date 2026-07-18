import type { Playlist } from '@shared/types'
import {
  IconGlobe,
  IconHeart,
  IconLayers,
  IconLibrary,
  IconMoon,
  IconMusic,
  IconPlus,
} from '@/components/ui/Icons'
import { usePlaylistStore } from '@/stores/playlistStore'

function CoverIcon({ kind }: { kind?: Playlist['coverIcon'] }) {
  switch (kind) {
    case 'heart':
      return <IconHeart size={32} />
    case 'moon':
      return <IconMoon size={32} />
    case 'music':
      return <IconMusic size={32} />
    case 'layers':
      return <IconLayers size={32} />
    case 'library':
      return <IconLibrary size={32} />
    case 'globe':
      return <IconGlobe size={32} />
    default:
      return <IconMusic size={32} />
  }
}

export function PlaylistsPage() {
  const playlists = usePlaylistStore((s) => s.playlists)

  return (
    <div>
      <div className="mb-[18px] flex flex-wrap items-center justify-between gap-3">
        <h2 className="flex items-center gap-2 text-xl font-semibold tracking-tight text-gleam-text">
          <IconMusic size={22} className="text-gleam-gold" />
          光集 <span className="text-[13px] font-normal text-gleam-muted">你的音乐收藏</span>
        </h2>
        <span className="inline-flex items-center gap-1 text-[13px] text-gleam-muted">
          <IconPlus size={16} /> 新建歌单
        </span>
      </div>

      <div className="mt-1.5 grid grid-cols-[repeat(auto-fill,minmax(150px,1fr))] gap-4">
        {playlists.map((pl) => (
          <div
            key={pl.id}
            className="cursor-default rounded-xl border border-white/[0.04] bg-gleam-panel px-3 pb-3 pt-3.5 transition-colors hover:border-gleam-gold/20"
          >
            <div className="mb-2.5 flex aspect-square items-center justify-center rounded-lg bg-[#2a2a2a] text-gleam-faint">
              <CoverIcon kind={pl.coverIcon} />
            </div>
            <div className="text-sm font-medium text-gleam-text">{pl.name}</div>
            <div className="mt-0.5 text-xs text-gleam-dim">{pl.trackCount} 首</div>
          </div>
        ))}
      </div>
    </div>
  )
}
