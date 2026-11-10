import { describe, expect, it } from 'vitest'
import { removeItemsFromSlots } from '@/lib/inventory/removeItemsFromSlots'
import type { InventorySlot } from '@/types/inventory/inventorySlot'

describe('removeItemsFromSlots', () => {
  it('removes units from matching stacks in slot order', () => {
    const slots: InventorySlot[] = [
      { itemId: 'sand-ore', amount: 3 },
      { itemId: 'palm-log', amount: 5 },
      { itemId: 'sand-ore', amount: 4 },
    ]

    const next = removeItemsFromSlots({
      slots,
      itemId: 'sand-ore',
      amount: 5,
    })

    expect(next).toEqual([
      null,
      { itemId: 'palm-log', amount: 5 },
      { itemId: 'sand-ore', amount: 2 },
    ])
  })

  it('returns null when there are not enough units', () => {
    const slots: InventorySlot[] = [{ itemId: 'sand-ore', amount: 2 }]

    expect(
      removeItemsFromSlots({
        slots,
        itemId: 'sand-ore',
        amount: 5,
      }),
    ).toBeNull()
  })

  it('returns the same slots when amount is not positive', () => {
    const slots: InventorySlot[] = [{ itemId: 'sand-ore', amount: 2 }]

    expect(
      removeItemsFromSlots({
        slots,
        itemId: 'sand-ore',
        amount: 0,
      }),
    ).toBe(slots)
  })
})
