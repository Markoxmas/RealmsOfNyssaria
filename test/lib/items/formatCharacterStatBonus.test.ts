import { describe, expect, it } from 'vitest'
import { formatCharacterStatBonus } from '@/lib/items/formatCharacterStatBonus'

describe('formatCharacterStatBonus', () => {
  it('formats positive and negative values', () => {
    expect(formatCharacterStatBonus({ stat: 'atk', value: 5 })).toBe('atk +5')
    expect(formatCharacterStatBonus({ stat: 'def', value: -2 })).toBe('def -2')
  })
})