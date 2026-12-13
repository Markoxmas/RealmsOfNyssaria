import { describe, expect, it } from 'vitest'
import { testInventorySlot } from '../../helpers/inventoryTestFixtures'
import { removeItemsFromSlots } from '@/lib/inventory/removeItemsFromSlots'

describe('removeItemsFromSlots', () => {
  it('drains stacks from the start until the amount is satisfied', () => {
    const slots = [
      testInventorySlot('sand-ore', 3),
      testInventorySlot('palm-log', 5),
      testInventorySlot('sand-ore', 4),
    ]

    const next = removeItemsFromSlots({
      slots,
      itemId: 'sand-ore',
      amount: 5,
    })

    expect(next).not.toBeNull()
    expect(next?.[0]).toBeNull()
    expect(next?.[1]).toMatchObject({ amount: 5, item: { id: 'palm-log' } })
    expect(next?.[2]).toMatchObject({ amount: 2, item: { id: 'sand-ore' } })
  })

  it('returns null when inventory does not have enough units', () => {
    const slots = [testInventorySlot('sand-ore', 2)]

    expect(
      removeItemsFromSlots({
        slots,
        itemId: 'sand-ore',
        amount: 5,
      }),
    ).toBeNull()
  })

  it('returns the same slots reference when amount is zero', () => {
    const slots = [testInventorySlot('sand-ore', 2)]

    expect(
      removeItemsFromSlots({
        slots,
        itemId: 'sand-ore',
        amount: 0,
      }),
    ).toBe(slots)
  })
})