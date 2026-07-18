import log from 'electron-log'

export function initLog(): void {
  log.initialize()
  log.info('Gleam main process started')
}
