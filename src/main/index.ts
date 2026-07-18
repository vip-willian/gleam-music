import { app, BrowserWindow, globalShortcut } from 'electron'
import { join } from 'path'
import { createMainWindow } from './window'
import { registerIpcHandlers } from './ipc'
import { initLog } from './utils/log'
import { createTray } from './tray'
import { registerToggleHotkey } from './hotkeys'
import { initUpdaterPlaceholder } from './updater'

let mainWindow: BrowserWindow | null = null

function getMainWindow(): BrowserWindow | null {
  return mainWindow
}

function loadWindow(win: BrowserWindow): void {
  if (process.env.ELECTRON_RENDERER_URL) {
    win.loadURL(process.env.ELECTRON_RENDERER_URL)
  } else {
    win.loadFile(join(__dirname, '../renderer/index.html'))
  }
}

app.whenReady().then(() => {
  initLog()
  initUpdaterPlaceholder()
  registerIpcHandlers(getMainWindow)
  mainWindow = createMainWindow()
  loadWindow(mainWindow)
  createTray(getMainWindow)
  registerToggleHotkey(getMainWindow)
})

app.on('will-quit', () => {
  globalShortcut.unregisterAll()
})

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit()
})

app.on('activate', () => {
  if (BrowserWindow.getAllWindows().length === 0) {
    mainWindow = createMainWindow()
    loadWindow(mainWindow)
  } else {
    mainWindow?.show()
  }
})
