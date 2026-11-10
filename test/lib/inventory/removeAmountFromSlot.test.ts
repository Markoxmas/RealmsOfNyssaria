import { describe, expect, it } from 'vitest'
import { removeAmountFromSlot } from '@/lib/inventory/removeAmountFromSlot'
import type { InventorySlot } from '@/types/inventory/inventorySlot'

describe('removeAmountFromSlot', () => {
  it('removes units from the targeted slot and clears it when empty', () => {
    const slots: InventorySlot[] = [{ itemId: 'helmet', amount: 1 }, null]

    const result = removeAmountFromSlot({
      slots,
      slotIndex: 0,
      itemId: 'helmet',
      amount: 1,
    })

    expect(result.removedAmount).toBe(1)
    expect(result.slots[0]).toBeNull()
  })

  it('removes only part of a stack when amount is lower than slot amount', () => {
    const slots: InventorySlot[] = [{ itemId: 'palm-log', amount: 10 }]

    const result = removeAmountFromSlot({
      slots,
      slotIndex: 0,
      itemId: 'palm-log',
      amount: 4,
    })

    expect(result.removedAmount).toBe(4)
    expect(result.slots[0]).toEqual({ itemId: 'palm-log', amount: 6 })
  })

  it('removes nothing when the slot item does not match', () => {
    const slots: InventorySlot[] = [{ itemId: 'helmet', amount: 1 }]

    const result = removeAmountFromSlot({
      slots,
      slotIndex: 0,
      itemId: 'ring',
      amount: 1,
    })

    expect(result.removedAmount).toBe(0)
    expect(result.slots).toEqual(slots)
  })
})
