import { defineConfig } from 'tsdown'

export default defineConfig({
  entry: ['src/index.ts'],
  deps: {
    alwaysBundle: ['cac', 'electron-window-state'],
    onlyBundle: false,
  },
})
