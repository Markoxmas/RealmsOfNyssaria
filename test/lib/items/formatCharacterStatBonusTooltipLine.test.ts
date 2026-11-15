import { describe, expect, it } from 'vitest'
import { formatCharacterStatBonusTooltipLine } from '@/lib/items/formatCharacterStatBonus'

describe('formatCharacterStatBonusTooltipLine', () => {
  it('uppercases attribute stat ids', () => {
    expect(formatCharacterStatBonusTooltipLine({ stat: 'str', value: 5 })).toBe('+5 STR')
  })

  it('keeps combat stat ids as configured', () => {
    expect(formatCharacterStatBonusTooltipLine({ stat: 'critDamage', value: 0.11 })).toBe(
      '+0.11 critDamage',
    )
  })
})