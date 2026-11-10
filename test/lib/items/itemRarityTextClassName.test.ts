import { describe, expect, it } from 'vitest'
import { itemRarityTextClassName } from '@/lib/items/itemRarityTextClassName'

describe('itemRarityTextClassName', () => {
  it('maps each rarity to a text color class', () => {
    expect(itemRarityTextClassName('common')).toBe('text-stone-100')
    expect(itemRarityTextClassName('unique')).toBe('text-red-500')
  })
})
