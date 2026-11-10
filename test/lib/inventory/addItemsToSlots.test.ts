import { describe, expect, it } from 'vitest'
import { addItemsToSlots } from '@/lib/inventory/addItemsToSlots'
import type { InventorySlot } from '@/types/inventory/inventorySlot'

function emptySlots(length: number): InventorySlot[] {
  return Array.from({ length }, () => null)
}

describe('addItemsToSlots', () => {
  it('places items into empty slots', () => {
    const result = addItemsToSlots({
      slots: emptySlots(3),
      itemId: 'palm-log',
      amount: 5,
      maxStack: 9999,
    })

    expect(result.addedAmount).toBe(5)
    expect(result.slots[0]).toEqual({ itemId: 'palm-log', amount: 5 })
    expect(result.slots[1]).toBeNull()
  })

  it('tops up an existing partial stack before using new slots', () => {
    const slots: InventorySlot[] = [
      { itemId: 'palm-log', amount: 8 },
      null,
    ]

    const result = addItemsToSlots({
      slots,
      itemId: 'palm-log',
      amount: 5,
      maxStack: 10,
    })

    expect(result.addedAmount).toBe(5)
    expect(result.slots[0]?.amount).toBe(10)
    expect(result.slots[1]).toEqual({ itemId: 'palm-log', amount: 3 })
  })

  it('uses one slot per unit when maxStack is 1', () => {
    const result = addItemsToSlots({
      slots: emptySlots(3),
      itemId: 'helmet',
      amount: 2,
      maxStack: 1,
    })

    expect(result.addedAmount).toBe(2)
    expect(result.slots[0]).toEqual({ itemId: 'helmet', amount: 1 })
    expect(result.slots[1]).toEqual({ itemId: 'helmet', amount: 1 })
  })

  it('returns addedAmount less than requested when inventory is full', () => {
    const slots: InventorySlot[] = [{ itemId: 'helmet', amount: 1 }]

    const result = addItemsToSlots({
      slots,
      itemId: 'palm-log',
      amount: 10,
      maxStack: 9999,
    })

    expect(result.addedAmount).toBe(0)
    expect(result.slots).toEqual(slots.map((slot) => (slot ? { ...slot } : null)))
  })

  it('returns addedAmount zero when amount is not positive', () => {
    const slots = emptySlots(2)

    const result = addItemsToSlots({
      slots,
      itemId: 'palm-log',
      amount: 0,
      maxStack: 10,
    })

    expect(result.addedAmount).toBe(0)
    expect(result.slots).toBe(slots)
  })
})
