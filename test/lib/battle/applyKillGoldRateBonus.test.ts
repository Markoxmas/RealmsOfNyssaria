import { describe, expect, it } from 'vitest'
import { applyKillGoldRateBonus } from '@/lib/battle/applyKillGoldRateBonus'

describe('applyKillGoldRateBonus', () => {
  it('returns rolled gold when rate is zero', () => {
    expect(applyKillGoldRateBonus(2, 0)).toBe(2)
  })

  it('scales gold with additive rate (5 = +500%)', () => {
    expect(applyKillGoldRateBonus(2, 5)).toBe(12)
  })
})