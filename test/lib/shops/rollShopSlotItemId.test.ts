import { describe, expect, it } from 'vitest'
import { rollShopSlotItemId } from '@/lib/shops/rollShopSlotItemId'

const offers = [
  { itemId: 'palm-log', probability: 0.7, goldCost: 2, amount: 5 },
  { itemId: 'super-palm-log', probability: 0.3, goldCost: 8, amount: 3 },
]

describe('rollShopSlotItemId', () => {
  it('picks the first offer when random is in its probability band', () => {
    expect(rollShopSlotItemId(offers, 0)).toBe('palm-log')
    expect(rollShopSlotItemId(offers, 0.69)).toBe('palm-log')
  })

  it('picks the second offer when random is in the remaining band', () => {
    expect(rollShopSlotItemId(offers, 0.7)).toBe('super-palm-log')
    expect(rollShopSlotItemId(offers, 0.99)).toBe('super-palm-log')
  })
})
