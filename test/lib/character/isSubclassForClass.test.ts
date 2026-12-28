import { describe, expect, it } from 'vitest'
import { isSubclassForClass } from '@/lib/character/isSubclassForClass'

describe('isSubclassForClass', () => {
  it('accepts a subclass that belongs to the class', () => {
    expect(isSubclassForClass('mage', 'dark-mage')).toBe(true)
  })

  it('rejects a subclass from another class', () => {
    expect(isSubclassForClass('mage', 'protector')).toBe(false)
  })
})
