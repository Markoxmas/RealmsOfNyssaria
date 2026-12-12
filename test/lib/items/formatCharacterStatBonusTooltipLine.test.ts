import { describe, expect, it } from 'vitest'
import { formatCharacterStatBonusTooltipLine } from '@/lib/items/formatCharacterStatBonus'

describe('formatCharacterStatBonusTooltipLine', () => {
  it('uppercases attribute stat ids', () => {
    expect(formatCharacterStatBonusTooltipLine({ stat: 'str', value: 5 })).toBe('+5 STR')
  })

  it('formats fractional stats between 0 and 1 as percents with labels', () => {
    expect(formatCharacterStatBonusTooltipLine({ stat: 'critDamage', value: 0.11 })).toBe(
      '+11% Critical Damage',
    )
    expect(formatCharacterStatBonusTooltipLine({ stat: 'bloodsuck', value: 0.05 })).toBe(
      '+5% Bloodsuck',
    )
  })
})