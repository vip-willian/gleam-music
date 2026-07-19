import { contextBridge, ipcRenderer } from 'electron'
import type { ElectronAPI } from '../shared/types'

const api: ElectronAPI = {
  scanLibrary: () => ipcRenderer.invoke('library:scan'),
  getLibrary: () => ipcRenderer.invoke('library:get'),
  resolveSong: (songId) => ipcRenderer.invoke('resolver:resolve', songId),
  play: (songId) => ipcRenderer.invoke('player:play', songId),
  pause: () => ipcRenderer.invoke('player:pause'),
  minimizeWindow: () => ipcRenderer.invoke('window:minimize'),
  maximizeWindow: () => ipcRenderer.invoke('window:maximize'),
  closeWindow: () => ipcRenderer.invoke('window:close'),
  toggleWindow: () => ipcRenderer.invoke('system:toggleWindow'),
  setGlobalShortcut: (accelerator) => ipcRenderer.invoke('system:setGlobalShortcut', accelerator),
  aiChat: (prompt) => ipcRenderer.invoke('ai:chat', prompt),
}

contextBridge.exposeInMainWorld('electronAPI', api)
