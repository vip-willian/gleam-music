import { ipcMain } from 'electron'
import type { BrowserWindow } from 'electron'
import type { Song } from '../../shared/types'
import { registerSystemIpc } from './system'
import { setToggleHotkey } from '../hotkeys'

const EMPTY_LIBRARY: Song[] = []

export function registerIpcHandlers(getMainWindow: () => BrowserWindow | null): void {
  ipcMain.handle('library:scan', async () => ({ ok: true as const, scanned: 0 }))
  ipcMain.handle('library:get', async () => EMPTY_LIBRARY)
  ipcMain.handle('resolver:resolve', async () => ({ ok: false as const, reason: 'stub' as const }))
  ipcMain.handle('player:play', async () => ({ ok: false as const, reason: 'stub' as const }))
  ipcMain.handle('player:pause', async () => ({ ok: false as const, reason: 'stub' as const }))
  ipcMain.handle('ai:chat', async (_e, prompt: string) => ({
    ok: false as const,
    reason: 'stub' as const,
    reply: `【stub】灵光尚未接入真实模型。收到：${String(prompt).slice(0, 80)}`,
  }))

  registerSystemIpc(getMainWindow)

  ipcMain.handle('system:setGlobalShortcut', async (_e, accelerator: string) => {
    const ok = setToggleHotkey(String(accelerator), getMainWindow)
    return { ok }
  })
}
