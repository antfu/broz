import { describe, expect, it } from 'vitest'
import { cleanNodeOptions } from '../bin/broz.js'

describe('cleanNodeOptions', () => {
  it('strips Yarn PnP loader options', () => {
    const options = '--require /tmp/project/.pnp.cjs --experimental-loader file:///tmp/project/.pnp.loader.mjs --max-old-space-size=4096'
    expect(cleanNodeOptions(options)).toBe('--max-old-space-size=4096')
  })

  it('returns an empty string when only PnP options are present', () => {
    const options = '--require /tmp/project/.pnp.cjs --experimental-loader file:///tmp/project/.pnp.loader.mjs'
    expect(cleanNodeOptions(options)).toBe('')
  })

  it('keeps non-PnP options', () => {
    expect(cleanNodeOptions('--trace-warnings')).toBe('--trace-warnings')
  })
})
