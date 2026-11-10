import { describe, expect, it } from 'vitest'
import { isItemRarity } from '@/lib/items/isItemRarity'

describe('isItemRarity', () => {
  it('accepts known rarity strings', () => {
    expect(isItemRarity('rare')).toBe(true)
    expect(isItemRarity('unique')).toBe(true)
  })

  it('rejects unknown values', () => {
    expect(isItemRarity('mythic')).toBe(false)
    expect(isItemRarity(1)).toBe(false)
  })
})
