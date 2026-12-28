import { describe, expect, it } from 'vitest'
import { getSubclassesForClass } from '@/lib/character/getSubclassesForClass'

describe('getSubclassesForClass', () => {
  it('returns the two mage subclasses from config', () => {
    expect(getSubclassesForClass('mage').map((subclass) => subclass.id)).toEqual([
      'dark-mage',
      'elemental-mage',
    ])
  })
})
