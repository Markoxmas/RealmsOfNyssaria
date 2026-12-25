import { describe, expect, it } from 'vitest'
import { getDotTickAtMs } from '@/lib/battle/getDotTickAtMs'

describe('getDotTickAtMs', () => {
  it('places four ticks at each quarter of a 4000 ms duration', () => {
    const appliedAt = 0
    const duration = 4_000
    const tickCount = 4

    expect(getDotTickAtMs({ appliedAt, duration, tickCount, tickIndex: 1 })).toBe(1_000)
    expect(getDotTickAtMs({ appliedAt, duration, tickCount, tickIndex: 2 })).toBe(2_000)
    expect(getDotTickAtMs({ appliedAt, duration, tickCount, tickIndex: 3 })).toBe(3_000)
    expect(getDotTickAtMs({ appliedAt, duration, tickCount, tickIndex: 4 })).toBe(4_000)
  })
})
