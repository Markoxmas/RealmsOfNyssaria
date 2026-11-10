import { describe, expect, it } from 'vitest'
import { itemRarities } from '@/lib/items/itemRarities'

describe('itemRarities', () => {
  it('lists all item rarity tiers in order', () => {
    expect(itemRarities).toEqual(['common', 'uncommon', 'rare', 'epic', 'unique'])
  })
})
