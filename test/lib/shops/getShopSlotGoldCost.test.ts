import { describe, expect, it } from 'vitest'
import { getShopSlotGoldCost } from '@/lib/shops/getShopSlotGoldCost'
import type { Shop } from '@/types/shops/shop'

const shop: Shop = {
  id: 'palm-forest-trader',
  merchantName: 'Sela of the Palms',
  image: 'test-merchant',
  slotGrid: [1, 1],
  refresh: 'daily',
  slots: [
    [
      { itemId: 'palm-log', probability: 0.7, goldCost: 2, amount: 5 },
      { itemId: 'super-palm-log', probability: 0.3, goldCost: 8, amount: 3 },
    ],
  ],
}

describe('getShopSlotGoldCost', () => {
  it('returns the gold cost for the rolled item in that slot', () => {
    expect(getShopSlotGoldCost(shop, 0, 'super-palm-log')).toBe(8)
  })

  it('returns undefined when the slot index is out of range', () => {
    expect(getShopSlotGoldCost(shop, 3, 'palm-log')).toBeUndefined()
  })

  it('returns undefined when the item is not offered in that slot', () => {
    expect(getShopSlotGoldCost(shop, 0, 'sand-ore')).toBeUndefined()
  })
})
