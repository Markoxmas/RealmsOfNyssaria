import { describe, expect, it } from 'vitest'
import { rollShopStock } from '@/lib/shops/rollShopStock'
import type { Shop } from '@/types/shops/shop'

const shop: Shop = {
  id: 'palm-forest-trader',
  merchantName: 'Sela of the Palms',
  image: 'test-merchant',
  slotGrid: [1, 2],
  refresh: 'daily',
  slots: [
    [
      { itemId: 'palm-log', probability: 0.7, goldCost: 2, amount: 5 },
      { itemId: 'super-palm-log', probability: 0.3, goldCost: 8, amount: 3 },
    ],
    [{ itemId: 'sand-ore', probability: 1, goldCost: 3, amount: 5 }],
  ],
}

describe('rollShopStock', () => {
  it('rolls each slot independently and marks stock as not bought', () => {
    const rolls = [0.1, 0.9]
    let index = 0
    const stock = rollShopStock(shop, () => rolls[index++] ?? 0)

    expect(stock).toEqual([
      { itemId: 'palm-log', bought: false },
      { itemId: 'sand-ore', bought: false },
    ])
  })
})
