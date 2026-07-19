import type { Quality } from '@shared/types'
import { IconCheck } from './Icons'

type QualityBadgeProps = {
  quality: Quality
  className?: string
}

const styles: Record<Quality, string> = {
  FLAC: 'bg-[rgba(76,175,80,0.12)] text-[#66bb6a]',
  '320k': 'bg-[rgba(255,193,7,0.12)] text-[#ffca28]',
  '128k': 'bg-[rgba(255,255,255,0.04)] text-gleam-dim',
}

export function QualityBadge({ quality, className = '' }: QualityBadgeProps) {
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-gleam-pill px-2 py-0.5 text-[11px] font-semibold ${styles[quality]} ${className}`}
    >
      {quality === 'FLAC' ? <IconCheck size={12} /> : null}
      {quality}
    </span>
  )
}
