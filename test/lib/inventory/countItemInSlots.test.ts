import { describe, expect, it } from 'vitest'
import { countItemInSlots } from '@/lib/inventory/countItemInSlots'
import type { InventorySlot } from '@/types/inventory/inventorySlot'

describe('countItemInSlots', () => {
  it('sums amounts across all matching slots', () => {
    const slots: InventorySlot[] = [
      { itemId: 'palm-log', amount: 4 },
      { itemId: 'sand-ore', amount: 2 },
      { itemId: 'palm-log', amount: 6 },
      null,
    ]

    expect(countItemInSlots(slots, 'palm-log')).toBe(10)
  })

  it('returns zero when the item is not present', () => {
    expect(countItemInSlots([null, { itemId: 'helmet', amount: 1 }], 'palm-log')).toBe(0)
  })
})
