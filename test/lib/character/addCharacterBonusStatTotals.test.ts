import { describe, expect, it } from 'vitest'
import { addCharacterBonusStatTotals } from '@/lib/character/addCharacterBonusStatTotals'
import { createEmptyCharacterBonusStatTotals } from '@/lib/character/createEmptyCharacterBonusStatTotals'

describe('addCharacterBonusStatTotals', () => {
  it('adds extra bonus values onto the totals', () => {
    const totals = createEmptyCharacterBonusStatTotals()
    totals.critRate = 0.03
    const extra = createEmptyCharacterBonusStatTotals()
    extra.critRate = 0.2
    extra.critDamage = 0.4

    addCharacterBonusStatTotals(totals, extra)

    expect(totals.critRate).toBeCloseTo(0.23)
    expect(totals.critDamage).toBeCloseTo(0.4)
  })
})
