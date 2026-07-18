import log from 'electron-log'

export function initLog(): void {
  log.initialize()
  log.transports.file.level = 'info'
  log.info('[gleam] log initialized')
}

export { log }
