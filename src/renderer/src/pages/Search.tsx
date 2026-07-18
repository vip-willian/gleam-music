import { Input } from '@/components/ui/Input'
import { QualityBadge } from '@/components/ui/QualityBadge'
import { useSearchStore } from '@/stores/searchStore'

const HOT_TAGS = ['🔥 周杰伦', '🔥 晴天', '🔥 爵士', '🔥 林俊杰', '🔥 稻香']

export function SearchPage() {
  const query = useSearchStore((s) => s.query)
  const setQuery = useSearchStore((s) => s.setQuery)
  const results = useSearchStore((s) => s.results)
  const resolvingId = useSearchStore((s) => s.resolvingId)
  const stubMessage = useSearchStore((s) => s.stubMessage)
  const startResolveStub = useSearchStore((s) => s.startResolveStub)

  return (
    <div>
      <div className="mb-[18px]">
        <h2 className="text-xl font-semibold tracking-tight text-gleam-text">
          🔍 追光 <span className="text-[13px] font-normal text-gleam-muted">全网搜索 · 音源解析</span>
        </h2>
      </div>

      <div className="mb-4 w-full">
        <Input
          icon={<span>🔍</span>}
          placeholder="搜索歌曲、歌手、专辑、歌词片段..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </div>

      <div className="mb-4 flex flex-wrap gap-x-3 gap-y-2 text-[13px] text-gleam-dim">
        {HOT_TAGS.map((tag) => (
          <button
            key={tag}
            type="button"
            className="hover:text-gleam-muted"
            onClick={() => setQuery(tag.replace('🔥 ', ''))}
          >
            {tag}
          </button>
        ))}
      </div>

      {stubMessage ? (
        <p className="mb-2 text-[13px] text-gleam-gold">{stubMessage}</p>
      ) : null}

      <div className="mb-2.5 text-[13px] text-gleam-dim">找到 42 个结果 · 🔍 追光中...</div>

      <table className="w-full border-collapse text-sm">
        <thead>
          <tr className="border-b border-white/[0.04] text-left text-xs font-medium text-gleam-dim">
            <th className="w-9 px-1.5 pb-2.5" />
            <th className="px-1.5 pb-2.5">歌名</th>
            <th className="px-1.5 pb-2.5">歌手</th>
            <th className="px-1.5 pb-2.5">来源</th>
            <th className="px-1.5 pb-2.5 text-center">音质</th>
            <th className="px-1.5 pb-2.5 text-right" />
          </tr>
        </thead>
        <tbody>
          {results.map((song) => {
            const resolving = resolvingId === song.id
            return (
              <tr key={song.id} className="border-b border-white/[0.02] hover:bg-white/[0.02]">
                <td className="px-1.5 py-1.5">🎵</td>
                <td className="px-1.5 py-1.5 font-medium text-gleam-text">{song.title}</td>
                <td className="px-1.5 py-1.5 text-gleam-muted">{song.artist}</td>
                <td className="px-1.5 py-1.5 text-[13px] text-gleam-dim">🌐 {song.source}</td>
                <td className="px-1.5 py-1.5 text-center">
                  <QualityBadge quality={song.quality} />
                </td>
                <td className="px-1.5 py-1.5 text-right">
                  <button
                    type="button"
                    className="text-gleam-gold"
                    onClick={() => startResolveStub(song.id)}
                  >
                    {resolving ? '⏳ 追光中...' : '▶'}
                  </button>
                </td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}
