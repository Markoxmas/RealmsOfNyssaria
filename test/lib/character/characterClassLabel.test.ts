import { describe, expect, it } from 'vitest'
import { characterClassLabel } from '@/lib/character/characterClassLabel'

describe('characterClassLabel', () => {
  it('returns display labels for character classes', () => {
    expect(characterClassLabel('warrior')).toBe('Warrior')
    expect(characterClassLabel('mage')).toBe('Mage')
  })
})
