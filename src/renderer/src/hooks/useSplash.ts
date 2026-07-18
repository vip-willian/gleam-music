import { useEffect } from 'react'
import { SPLASH_MS } from '@shared/constants'
import { useUiStore } from '@/stores/uiStore'

/** Starts splash timer once; marks splashDone after SPLASH_MS. */
export function useSplash(): boolean {
  const splashDone = useUiStore((s) => s.splashDone)
  const setSplashDone = useUiStore((s) => s.setSplashDone)

  useEffect(() => {
    if (splashDone) return
    const t = window.setTimeout(() => setSplashDone(true), SPLASH_MS)
    return () => window.clearTimeout(t)
  }, [splashDone, setSplashDone])

  return splashDone
}
