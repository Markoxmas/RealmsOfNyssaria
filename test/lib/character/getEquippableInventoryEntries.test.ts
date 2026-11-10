import { describe, expect, it } from 'vitest'
import { defaultItemsById } from '@/config/default/loaders/items'
import { getEquippableInventoryEntries } from '@/lib/character/getEquippableInventoryEntries'
import type { InventorySlot } from '@/types/inventory/inventorySlot'

describe('getEquippableInventoryEntries', () => {
  it('returns head-slot gear that matches class and level', () => {
    const slots: InventorySlot[] = [
      { itemId: 'helmet', amount: 1 },
      { itemId: 'palm-log', amount: 5 },
      null,
    ]

    const entries = getEquippableInventoryEntries(slots, 'head', 'warrior', 1, defaultItemsById)

    expect(entries).toHaveLength(1)
    expect(entries[0]).toMatchObject({
      inventorySlotIndex: 0,
      itemId: 'helmet',
      amount: 1,
    })
  })

  it('omits items with the wrong subtype or class', () => {
    const slots: InventorySlot[] = [{ itemId: 'ring', amount: 1 }]

    expect(
      getEquippableInventoryEntries(slots, 'head', 'warrior', 1, defaultItemsById),
    ).toEqual([])
  })
})
