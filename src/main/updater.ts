import { log } from './utils/log'

export function initUpdaterPlaceholder(): void {
  // electron-updater 仅配置占位；本 change 不检查、不下载、不安装
  log.info('[updater] placeholder only — skipped autoUpdate')
}
