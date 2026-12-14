import { describe, expect, it } from 'vitest'
import { getTravelDurationMs } from '@/lib/map/getTravelDurationMs'

describe('getTravelDurationMs', () => {
  it('converts squares per hour into duration (10 speed, 2 tiles = 12 minutes)', () => {
    expect(getTravelDurationMs(2, 10)).toBe(12 * 60 * 1000)
  })

  it('returns zero when distance is zero', () => {
    expect(getTravelDurationMs(0, 10)).toBe(0)
  })
})