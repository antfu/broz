import type { BrowserWindow } from 'electron'

export function registerResizeKeyboardShortcuts(window: BrowserWindow) {
  window.webContents.on('before-input-event', () => {
    //
  })
}
