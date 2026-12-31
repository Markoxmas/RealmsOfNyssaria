import { describe, expect, it } from 'vitest'
import { applyKillExpRateBonus } from '@/lib/battle/applyKillExpRateBonus'

describe('applyKillExpRateBonus', () => {
  it('returns base exp when rate is zero', () => {
    expect(applyKillExpRateBonus(30, 0)).toBe(30)
  })

  it('scales exp with additive rate (5 = +500%)', () => {
    expect(applyKillExpRateBonus(30, 5)).toBe(180)
  })
})