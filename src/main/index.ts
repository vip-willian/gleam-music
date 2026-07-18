import { app, BrowserWindow } from 'electron'
import { join } from 'path'
import { createMainWindow } from './window'
import { registerIpcHandlers } from './ipc'
import { initLog } from './utils/log'

let mainWindow: BrowserWindow | null = null

app.whenReady().then(() => {
  initLog()
  registerIpcHandlers()
  mainWindow = createMainWindow()
  if (process.env.ELECTRON_RENDERER_URL) {
    mainWindow.loadURL(process.env.ELECTRON_RENDERER_URL)
  } else {
    mainWindow.loadFile(join(__dirname, '../renderer/index.html'))
  }
})

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit()
})

app.on('activate', () => {
  if (BrowserWindow.getAllWindows().length === 0) {
    mainWindow = createMainWindow()
    if (process.env.ELECTRON_RENDERER_URL) {
      mainWindow.loadURL(process.env.ELECTRON_RENDERER_URL)
    } else {
      mainWindow.loadFile(join(__dirname, '../renderer/index.html'))
    }
  }
})
