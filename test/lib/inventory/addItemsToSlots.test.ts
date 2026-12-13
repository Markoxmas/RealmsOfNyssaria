import { describe, expect, it } from 'vitest'
import { testInventorySlot, testItem } from '../../helpers/inventoryTestFixtures'
import { addItemsToSlots } from '@/lib/inventory/addItemsToSlots'
import type { InventorySlot } from '@/types/inventory/inventorySlot'

function emptySlots(length: number): InventorySlot[] {
  return Array.from({ length }, () => null)
}

describe('addItemsToSlots', () => {
  it('places items into empty slots', () => {
    const palmLog = testItem('palm-log')

    const result = addItemsToSlots({
      slots: emptySlots(3),
      item: palmLog,
      amount: 5,
      maxStack: 9999,
    })

    expect(result.addedAmount).toBe(5)
    expect(result.slots[0]).toMatchObject({ amount: 5, item: { id: 'palm-log' } })
    expect(result.slots[1]).toBeNull()
  })

  it('tops up an existing partial stack before using new slots', () => {
    const palmLog = testItem('palm-log')
    const slots: InventorySlot[] = [testInventorySlot('palm-log', 8), null]

    const result = addItemsToSlots({
      slots,
      item: palmLog,
      amount: 5,
      maxStack: 10,
    })

    expect(result.addedAmount).toBe(5)
    expect(result.slots[0]?.amount).toBe(10)
    expect(result.slots[1]).toMatchObject({ amount: 3, item: { id: 'palm-log' } })
  })

  it('uses one slot per unit when maxStack is 1', () => {
    const helmet = testItem('helmet')

    const result = addItemsToSlots({
      slots: emptySlots(3),
      item: helmet,
      amount: 2,
      maxStack: 1,
    })

    expect(result.addedAmount).toBe(2)
    expect(result.slots[0]).toMatchObject({ amount: 1, item: { id: 'helmet' } })
    expect(result.slots[1]).toMatchObject({ amount: 1, item: { id: 'helmet' } })
  })

  it('returns addedAmount less than requested when inventory is full', () => {
    const slots: InventorySlot[] = [testInventorySlot('helmet', 1)]

    const result = addItemsToSlots({
      slots,
      item: testItem('palm-log'),
      amount: 10,
      maxStack: 9999,
    })

    expect(result.addedAmount).toBe(0)
    expect(result.slots[0]?.item.id).toBe('helmet')
  })

  it('returns addedAmount zero when amount is not positive', () => {
    const slots = emptySlots(2)

    const result = addItemsToSlots({
      slots,
      item: testItem('palm-log'),
      amount: 0,
      maxStack: 10,
    })

    expect(result.addedAmount).toBe(0)
    expect(result.slots).toBe(slots)
  })
})