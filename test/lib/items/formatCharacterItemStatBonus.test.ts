import { describe, expect, it } from 'vitest'
import {
  formatCharacterItemStatBonus,
  formatCharacterItemStatBonusTooltipLine,
} from '@/lib/items/formatCharacterItemStatBonus'

describe('formatCharacterItemStatBonus', () => {
  it('formats flat attribute and rating stats', () => {
    expect(formatCharacterItemStatBonus({ stat: 'atk', value: 5 })).toBe('ATK +5')
    expect(formatCharacterItemStatBonus({ stat: 'ferocity', value: 55 })).toBe('Ferocity +55')
  })
})

describe('formatCharacterItemStatBonusTooltipLine', () => {
  it('formats tooltip lines for ratings and attributes', () => {
    expect(formatCharacterItemStatBonusTooltipLine({ stat: 'str', value: 5 })).toBe('+5 STR')
    expect(formatCharacterItemStatBonusTooltipLine({ stat: 'precision', value: 150 })).toBe(
      '+150 Precision',
    )
  })
})