import type { ElectronAPI } from '@shared/types'

export function getElectronAPI(): ElectronAPI | null {
  return typeof window !== 'undefined' && window.electronAPI ? window.electronAPI : null
}
