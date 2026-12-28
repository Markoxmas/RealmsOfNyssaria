import { describe, expect, it } from 'vitest'
import { characterSubclassLabel } from '@/lib/character/characterSubclassLabel'

describe('characterSubclassLabel', () => {
  it('returns display labels for character subclasses', () => {
    expect(characterSubclassLabel('dark-mage')).toBe('Dark Mage')
    expect(characterSubclassLabel('protector')).toBe('Protector')
  })
})
