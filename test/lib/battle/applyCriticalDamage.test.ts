import { describe, expect, it } from 'vitest'
import { applyCriticalDamage } from '@/lib/battle/applyCriticalDamage'

describe('applyCriticalDamage', () => {
  it('returns base damage when the hit is not a crit', () => {
    expect(
      applyCriticalDamage({ damage: 100, critDamage: 0.5, isCrit: false }),
    ).toBe(100)
  })

  it('adds crit damage bonus when the hit is a crit', () => {
    expect(
      applyCriticalDamage({ damage: 100, critDamage: 0.3, isCrit: true }),
    ).toBe(130)
  })
})
