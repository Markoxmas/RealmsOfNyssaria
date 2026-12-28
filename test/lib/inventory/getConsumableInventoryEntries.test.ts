import { describe, expect, it } from 'vitest'
import { defaultItemsById } from '@/config/default/loaders/items'
import { getConsumableInventoryEntries } from '@/lib/inventory/getConsumableInventoryEntries'
import { cloneItem } from '@/lib/items/cloneItem'

describe('getConsumableInventoryEntries', () => {
  it('returns only consumable inventory stacks', () => {
    const food = cloneItem(defaultItemsById['food-ration'])
    const entries = getConsumableInventoryEntries([
      null,
      food ? { item: food, amount: 5 } : null,
      { item: cloneItem(defaultItemsById['helmet']), amount: 1 },
    ])

    expect(entries).toHaveLength(1)
    expect(entries[0]?.itemId).toBe('food-ration')
    expect(entries[0]?.amount).toBe(5)
  })
})