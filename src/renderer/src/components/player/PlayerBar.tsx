import { useRef } from 'react'
import { formatDuration } from '@/mocks/songs'
import { usePlayerStore } from '@/stores/playerStore'
import {
  IconHeart,
  IconPause,
  IconPlay,
  IconQueue,
  IconSkipBack,
  IconSkipForward,
  IconVolume,
} from '@/components/ui/Icons'
import styles from './PlayerBar.module.css'

export function PlayerBar() {
  const current = usePlayerStore((s) => s.current)
  const playingVisual = usePlayerStore((s) => s.playingVisual)
  const positionRatio = usePlayerStore((s) => s.positionRatio)
  const queueOpen = usePlayerStore((s) => s.queueOpen)
  const togglePlayingVisual = usePlayerStore((s) => s.togglePlayingVisual)
  const setPositionRatio = usePlayerStore((s) => s.setPositionRatio)
  const setQueueOpen = usePlayerStore((s) => s.setQueueOpen)
  const trackRef = useRef<HTMLDivElement>(null)

  const duration = current?.durationSec ?? 0
  const elapsed = Math.round(duration * positionRatio)

  function onTrackPointer(clientX: number): void {
    const el = trackRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const ratio = (clientX - rect.left) / rect.width
    setPositionRatio(ratio)
  }

  return (
    <footer className="relative flex h-[68px] min-h-[68px] items-center gap-3 border-t border-white/[0.04] bg-gleam-panel py-0 pl-2.5 pr-3.5">
      <div className="relative h-11 w-11 shrink-0 rounded bg-[#2a2a2a] shadow-[0_0_12px_rgba(245,166,35,0.06)] ring-1 ring-gleam-gold/10" />
      <div className="min-w-[110px] shrink-0">
        <div className="text-sm font-semibold text-gleam-text">{current?.title ?? '—'}</div>
        <div className="text-xs text-gleam-muted">{current?.artist ?? ''}</div>
      </div>

      <div className="flex shrink-0 items-center gap-3.5">
        <button type="button" className="text-gleam-muted hover:text-gleam-text" aria-label="上一首">
          <IconSkipBack size={20} />
        </button>
        <button
          type="button"
          className="text-gleam-gold"
          onClick={togglePlayingVisual}
          aria-label={playingVisual ? '暂停' : '播放'}
        >
          {playingVisual ? <IconPause size={28} /> : <IconPlay size={28} />}
        </button>
        <button type="button" className="text-gleam-muted hover:text-gleam-text" aria-label="下一首">
          <IconSkipForward size={20} />
        </button>
      </div>

      <div className="flex min-w-[120px] flex-1 items-center gap-2.5">
        <span className="w-10 shrink-0 text-right font-mono text-xs text-gleam-dim">
          {formatDuration(elapsed)}
        </span>
        <div
          ref={trackRef}
          className={styles.track}
          role="slider"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(positionRatio * 100)}
          tabIndex={0}
          onClick={(e) => onTrackPointer(e.clientX)}
          onKeyDown={(e) => {
            if (e.key === 'ArrowRight') setPositionRatio(positionRatio + 0.02)
            if (e.key === 'ArrowLeft') setPositionRatio(positionRatio - 0.02)
          }}
        >
          <div className={styles.fill} style={{ width: `${positionRatio * 100}%` }} />
          <div className={styles.thumb} style={{ left: `${positionRatio * 100}%` }} />
        </div>
        <span className="w-10 shrink-0 font-mono text-xs text-gleam-dim">
          {formatDuration(duration)}
        </span>
      </div>

      <div className="flex shrink-0 items-center gap-2.5 text-gleam-dim">
        <button type="button" className="text-gleam-gold" aria-label="喜欢">
          <IconHeart size={18} className="fill-gleam-gold" />
        </button>
        <button type="button" aria-label="音量">
          <IconVolume size={18} />
        </button>
        <button
          type="button"
          onClick={() => setQueueOpen(!queueOpen)}
          aria-label="播放队列"
          aria-pressed={queueOpen}
        >
          <IconQueue size={18} />
        </button>
      </div>
    </footer>
  )
}
