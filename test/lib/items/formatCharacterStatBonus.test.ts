import { describe, expect, it } from 'vitest'
import { formatCharacterStatBonus } from '@/lib/items/formatCharacterStatBonus'

describe('formatCharacterStatBonus', () => {
  it('formats positive and negative values', () => {
    expect(formatCharacterStatBonus({ stat: 'atk', value: 5 })).toBe('ATK +5')
    expect(formatCharacterStatBonus({ stat: 'def', value: -2 })).toBe('DEF -2')
  })

  it('formats fractional values as percents', () => {
    expect(formatCharacterStatBonus({ stat: 'critDamage', value: 0.11 })).toBe(
      'Critical Damage +11%',
    )
  })
})