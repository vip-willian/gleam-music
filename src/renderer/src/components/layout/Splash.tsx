import { Logo } from '../brand/Logo'
import { useSplash } from '@/hooks/useSplash'

export function Splash() {
  const splashDone = useSplash()

  if (splashDone) return null

  return (
    <div
      className="absolute inset-0 z-[100] flex flex-col items-center justify-center bg-gleam-bg pointer-events-auto"
      data-testid="splash"
    >
      <Logo size={110} withWordmark className="anim-breathe" />
      <h1 className="mt-5 text-[38px] font-bold tracking-wide text-gleam-text">
        拾光 · <span className="text-gleam-gold">Gleam</span>
      </h1>
      <p className="mt-2 text-[15px] tracking-[2px] text-gleam-dim">拾起每一刻发光的旋律</p>
      <div className="mt-7 flex h-12 w-12 items-center justify-center rounded-full border-2 border-[rgba(245,166,35,0.2)] anim-pulse-ring">
        <div className="h-3 w-3 rounded-full bg-gleam-gold anim-breathe" />
      </div>
    </div>
  )
}
