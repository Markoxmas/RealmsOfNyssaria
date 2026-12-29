import { describe, expect, it } from 'vitest'
import { getShopSlotAmount } from '@/lib/shops/getShopSlotAmount'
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
      { itemId: 'helmet', probability: 0.3, goldCost: 25, amount: 1 },
    ],
  ],
}

describe('getShopSlotAmount', () => {
  it('returns the configured amount for the rolled item in that slot', () => {
    expect(getShopSlotAmount(shop, 0, 'palm-log')).toBe(5)
  })

  it('returns undefined when the item is not offered in that slot', () => {
    expect(getShopSlotAmount(shop, 0, 'sand-ore')).toBeUndefined()
  })
})
