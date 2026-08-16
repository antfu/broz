import type { BrowserWindow, Event, Input } from 'electron'
import { WINDOW_SIZES } from './constants'
import { range } from './utils'

export function registerResizeKeyboardShortcuts(window: BrowserWindow) {
  window.webContents.on('before-input-event', (event: Event, input: Input) => {
    const cmdOrControl = input.control || input.meta
    const pressedInput = input.key

    if (!cmdOrControl) {
      return
    }

    if (!range(9, true).includes(pressedInput)) {
      return
    }

    const pressedKeyInteger = parseInt(input.key)
    if (pressedKeyInteger > WINDOW_SIZES.length || pressedKeyInteger < 0) {
      return
    }

    const windowWidth = WINDOW_SIZES[pressedKeyInteger - 1].width
    const windowHeight = WINDOW_SIZES[pressedKeyInteger - 1].height
    window.setSize(windowWidth, windowHeight)
    event.preventDefault()
  })
}
