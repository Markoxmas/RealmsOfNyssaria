import { describe, expect, it } from 'vitest'
import { calculateAttackIntervalMs } from '@/lib/character/calculateAttackIntervalMs'

describe('calculateAttackIntervalMs', () => {
  it('returns base speed when atk speed bonus is zero', () => {
    expect(calculateAttackIntervalMs(800, 0)).toBe(800)
  })

  it('shortens interval when atk speed is positive', () => {
    expect(calculateAttackIntervalMs(800, 1)).toBe(400)
  })

  it('ignores negative atk speed as zero bonus', () => {
    expect(calculateAttackIntervalMs(1000, -0.5)).toBe(1000)
  })
})
