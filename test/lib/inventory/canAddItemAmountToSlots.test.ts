import { describe, expect, it } from 'vitest'
import { testInventorySlot, testItem } from '../../helpers/inventoryTestFixtures'
import { canAddItemAmountToSlots } from '@/lib/inventory/canAddItemAmountToSlots'
import type { InventorySlot } from '@/types/inventory/inventorySlot'

describe('canAddItemAmountToSlots', () => {
  it('returns true when an empty slot can hold the item', () => {
    expect(
      canAddItemAmountToSlots({
        slots: [null],
        item: testItem('palm-log'),
        amount: 1,
      }),
    ).toBe(true)
  })

  it('returns true when an existing stack has room', () => {
    const slots: InventorySlot[] = [testInventorySlot('palm-log', 4)]

    expect(
      canAddItemAmountToSlots({
        slots,
        item: testItem('palm-log'),
        amount: 1,
      }),
    ).toBe(true)
  })

  it('returns false when every slot is occupied and the item cannot stack', () => {
    const slots: InventorySlot[] = [testInventorySlot('helmet', 1)]

    expect(
      canAddItemAmountToSlots({
        slots,
        item: testItem('helmet'),
        amount: 1,
      }),
    ).toBe(false)
  })

  it('returns false when amount is not positive', () => {
    expect(
      canAddItemAmountToSlots({
        slots: [null],
        item: testItem('palm-log'),
        amount: 0,
      }),
    ).toBe(false)
  })
})
