import { globalShortcut, BrowserWindow } from 'electron'
import { DEFAULT_TOGGLE_SHORTCUT } from '../shared/constants'
import { log } from './utils/log'

let current = DEFAULT_TOGGLE_SHORTCUT

export function registerToggleHotkey(getMainWindow: () => BrowserWindow | null): boolean {
  globalShortcut.unregisterAll()
  const ok = globalShortcut.register(current, () => {
    const w = getMainWindow()
    if (!w) return
    if (w.isVisible() && w.isFocused()) w.hide()
    else {
      w.show()
      w.focus()
    }
  })
  log.info('[hotkey] register', current, ok)
  return ok
}

export function setToggleHotkey(
  accelerator: string,
  getMainWindow: () => BrowserWindow | null,
): boolean {
  current = accelerator
  return registerToggleHotkey(getMainWindow)
}

export function getToggleHotkey(): string {
  return current
}
