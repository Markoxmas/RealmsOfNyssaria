import { describe, expect, it } from 'vitest'
import { itemRarityBorderClassName } from '@/lib/items/itemRarityBorderClassName'

describe('itemRarityBorderClassName', () => {
  it('maps each rarity to a border color class', () => {
    expect(itemRarityBorderClassName('epic')).toBe('border-purple-500')
  })

  it('falls back when rarity is undefined', () => {
    expect(itemRarityBorderClassName(undefined)).toBe('border-stone-700/70')
  })
})
