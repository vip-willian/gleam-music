import { BrowserWindow, ipcMain } from 'electron'

export function registerSystemIpc(getMainWindow: () => BrowserWindow | null): void {
  ipcMain.handle('window:minimize', () => getMainWindow()?.minimize())
  ipcMain.handle('window:maximize', () => {
    const w = getMainWindow()
    if (!w) return
    if (w.isMaximized()) w.unmaximize()
    else w.maximize()
  })
  ipcMain.handle('window:close', () => getMainWindow()?.close())
  ipcMain.handle('system:toggleWindow', async () => {
    const w = getMainWindow()
    if (!w) return
    if (w.isVisible() && w.isFocused()) w.hide()
    else {
      w.show()
      w.focus()
    }
  })
}
