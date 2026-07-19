import { Menu, Tray, app, nativeImage, BrowserWindow } from 'electron'
import { join } from 'path'

export function createTray(getMainWindow: () => BrowserWindow | null): Tray {
  const iconPath = join(__dirname, '../../resources/icons/trayTemplate.png')
  const icon = nativeImage.createFromPath(iconPath)
  const tray = new Tray(icon.isEmpty() ? nativeImage.createEmpty() : icon)
  tray.setToolTip('拾光')
  const contextMenu = Menu.buildFromTemplate([
    {
      label: '显示/隐藏',
      click: () => {
        const w = getMainWindow()
        if (!w) return
        if (w.isVisible()) w.hide()
        else {
          w.show()
          w.focus()
        }
      },
    },
    { type: 'separator' },
    { label: '退出', click: () => app.quit() },
  ])
  tray.setContextMenu(contextMenu)
  // macOS：Menu.setApplicationMenu 迷你控制留待后续增强
  return tray
}
