import { describe, expect, it } from 'vitest'
import { estimateCollectBattleLimit } from '@/lib/battle/estimateCollectBattleLimit'

describe('estimateCollectBattleLimit', () => {
  it('returns zero when collect amount is not positive', () => {
    expect(estimateCollectBattleLimit(0, 0.5)).toBe(0)
  })

  it('uses a large fallback when drop rate is zero', () => {
    expect(estimateCollectBattleLimit(2, 0)).toBe(100)
  })

  it('scales expected kills by drop rate with a safety multiplier', () => {
    expect(estimateCollectBattleLimit(10, 0.5)).toBe(100)
  })
})
