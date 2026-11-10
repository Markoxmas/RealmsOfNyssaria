import { describe, expect, it } from 'vitest'
import { rollBlock } from '@/lib/battle/rollBlock'

describe('rollBlock', () => {
  it('blocks when random is below block rate', () => {
    expect(rollBlock({ blockRate: 0.5, random: 0.49 })).toBe(true)
  })

  it('does not block when random meets or exceeds block rate', () => {
    expect(rollBlock({ blockRate: 0.5, random: 0.5 })).toBe(false)
    expect(rollBlock({ blockRate: 0.5, random: 0.99 })).toBe(false)
  })

  it('never blocks when block rate is zero', () => {
    expect(rollBlock({ blockRate: 0, random: 0 })).toBe(false)
  })
})
