import { useRef } from 'react'
import { formatDuration } from '@/mocks/songs'
import { usePlayerStore } from '@/stores/playerStore'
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
    <footer className="relative flex h-[68px] min-h-[68px] items-center gap-4 border-t border-white/[0.04] bg-gleam-panel px-5">
      <div className="relative h-11 w-11 shrink-0 rounded-md bg-[#2a2a2a] shadow-[0_0_16px_rgba(245,166,35,0.35)] ring-1 ring-gleam-gold/30" />
      <div className="min-w-[110px] shrink-0">
        <div className="text-sm font-semibold text-gleam-text">{current?.title ?? '—'}</div>
        <div className="text-xs text-gleam-muted">{current?.artist ?? ''}</div>
      </div>

      <div className="flex shrink-0 items-center gap-3.5">
        <button type="button" className="text-gleam-muted hover:text-gleam-text" aria-label="上一首">
          ⏮
        </button>
        <button
          type="button"
          className="flex h-9 w-9 items-center justify-center rounded-full bg-gleam-gold text-gleam-bg"
          onClick={togglePlayingVisual}
          aria-label={playingVisual ? '暂停' : '播放'}
        >
          {playingVisual ? '⏸' : '▶'}
        </button>
        <button type="button" className="text-gleam-muted hover:text-gleam-text" aria-label="下一首">
          ⏭
        </button>
      </div>

      <div className="flex min-w-0 flex-1 items-center gap-3">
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

      <div className="flex shrink-0 items-center gap-3 text-gleam-muted">
        <button type="button" className="text-gleam-gold" aria-label="喜欢">
          ♥
        </button>
        <span aria-hidden>🔊</span>
        <button
          type="button"
          className="text-base hover:text-gleam-text"
          onClick={() => setQueueOpen(!queueOpen)}
          aria-label="播放队列"
          aria-pressed={queueOpen}
        >
          📋
        </button>
      </div>
    </footer>
  )
}
