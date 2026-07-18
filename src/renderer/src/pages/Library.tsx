import { useLibraryStore } from '@/stores/libraryStore'
import { formatDuration } from '@/mocks/songs'
import { Input } from '@/components/ui/Input'
import { QualityBadge } from '@/components/ui/QualityBadge'
import { IconLibrary, IconPlus, IconRefresh, IconSearch } from '@/components/ui/Icons'

export function LibraryPage() {
  const query = useLibraryStore((s) => s.query)
  const setQuery = useLibraryStore((s) => s.setQuery)
  const allSongs = useLibraryStore((s) => s.songs)
  const q = query.trim().toLowerCase()
  const songs = !q
    ? allSongs
    : allSongs.filter(
        (s) =>
          s.title.toLowerCase().includes(q) ||
          s.artist.toLowerCase().includes(q) ||
          s.album.toLowerCase().includes(q),
      )

  return (
    <div>
      <div className="mb-[18px] flex flex-wrap items-center justify-between gap-3">
        <h2 className="flex items-center gap-2 text-xl font-semibold tracking-tight text-gleam-text">
          <IconLibrary size={22} className="text-gleam-gold" />
          拾光柜 <span className="text-[13px] font-normal text-gleam-muted">共 1,284 首 · 32.5 GB</span>
        </h2>
        <div className="flex gap-3 text-[13px] text-gleam-muted">
          <span className="inline-flex items-center gap-1">
            <IconPlus size={16} /> 添加目录
          </span>
          <span className="inline-flex items-center gap-1">
            <IconRefresh size={16} /> 刷新
          </span>
        </div>
      </div>

      <div className="mb-4 max-w-[420px]">
        <Input
          icon={<IconSearch size={16} />}
          placeholder="搜索本地歌曲、歌手、专辑..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </div>

      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-sm">
          <thead>
            <tr className="border-b border-white/[0.04] text-left text-xs font-medium tracking-wide text-gleam-dim">
              <th className="w-8 px-1.5 pb-2.5 pt-1.5 text-center">#</th>
              <th className="px-1.5 pb-2.5 pt-1.5">歌名</th>
              <th className="px-1.5 pb-2.5 pt-1.5">歌手</th>
              <th className="px-1.5 pb-2.5 pt-1.5">专辑</th>
              <th className="px-1.5 pb-2.5 pt-1.5 text-right">时长</th>
              <th className="px-1.5 pb-2.5 pt-1.5 text-center">音质</th>
            </tr>
          </thead>
          <tbody>
            {songs.map((song, i) => (
              <tr
                key={song.id}
                className="border-b border-white/[0.02] text-gleam-text hover:bg-white/[0.02]"
              >
                <td className="px-1.5 py-1.5 text-center tabular-nums text-gleam-faint">{i + 1}</td>
                <td className="px-1.5 py-1.5 font-medium">{song.title}</td>
                <td className="px-1.5 py-1.5 text-gleam-muted">{song.artist}</td>
                <td className="px-1.5 py-1.5 text-gleam-muted">{song.album}</td>
                <td className="px-1.5 py-1.5 text-right font-mono text-[13px] text-gleam-dim">
                  {formatDuration(song.durationSec)}
                </td>
                <td className="px-1.5 py-1.5 text-center">
                  <QualityBadge quality={song.quality} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="border-t border-white/[0.02] px-1.5 pb-1 pt-4 text-center text-[13px] text-gleam-faint">
          共 1,284 首 · 滚动查看更多
        </div>
      </div>
    </div>
  )
}
