import { describe, expect, it } from 'vitest'
import { getGameSubclass } from '@/lib/character/getGameSubclass'

describe('getGameSubclass', () => {
  it('returns subclass metadata from the class catalog', () => {
    expect(getGameSubclass('elemental-mage').name).toBe('Elemental Mage')
  })

  it('throws for an unknown subclass id', () => {
    expect(() => getGameSubclass('frost')).toThrow('Unknown character subclass id: frost')
  })
})
