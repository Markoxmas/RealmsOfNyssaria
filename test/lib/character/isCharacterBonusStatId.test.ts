import { describe, expect, it } from 'vitest'
import { isCharacterBonusStatId } from '@/lib/character/isCharacterBonusStatId'

describe('isCharacterBonusStatId', () => {
  it('accepts configured combat and attribute stats', () => {
    expect(isCharacterBonusStatId('str')).toBe(true)
    expect(isCharacterBonusStatId('critDamage')).toBe(true)
    expect(isCharacterBonusStatId('bloodsuck')).toBe(true)
  })

  it('rejects unknown stats', () => {
    expect(isCharacterBonusStatId('hp')).toBe(false)
    expect(isCharacterBonusStatId('totalHp')).toBe(false)
  })
})