import type { Song } from '@shared/types'
import { IconPlay } from './Icons'

type SongCardProps = {
  song: Song
  onPlay?: () => void
  className?: string
}

export function SongCard({ song, onPlay, className = '' }: SongCardProps) {
  return (
    <div
      className={`flex cursor-default items-center gap-2.5 rounded-gleam-sm border border-transparent bg-[#242424] px-2.5 py-1.5 pl-2 transition-colors hover:border-gleam-gold/25 ${className}`}
    >
      <div
        className="h-8 w-8 shrink-0 rounded bg-[#333]"
        style={song.coverUrl ? { backgroundImage: `url(${song.coverUrl})`, backgroundSize: 'cover' } : undefined}
        aria-hidden
      />
      <div className="min-w-0 flex-1">
        <div className="truncate text-[13px] font-medium text-gleam-text">{song.title}</div>
        <div className="truncate text-xs text-gleam-muted">{song.artist}</div>
      </div>
      <button
        type="button"
        className="flex h-[26px] w-[26px] shrink-0 items-center justify-center rounded-full bg-gleam-gold/10 text-gleam-gold"
        onClick={onPlay}
        aria-label={`播放 ${song.title}`}
      >
        <IconPlay size={13} />
      </button>
    </div>
  )
}
