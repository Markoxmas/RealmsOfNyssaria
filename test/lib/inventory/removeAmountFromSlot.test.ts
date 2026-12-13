import { describe, expect, it } from 'vitest'
import { testInventorySlot } from '../../helpers/inventoryTestFixtures'
import { removeAmountFromSlot } from '@/lib/inventory/removeAmountFromSlot'
import type { InventorySlot } from '@/types/inventory/inventorySlot'

describe('removeAmountFromSlot', () => {
  it('removes the slot when amount reaches zero', () => {
    const slots: InventorySlot[] = [testInventorySlot('helmet', 1), null]

    const result = removeAmountFromSlot({
      slots,
      slotIndex: 0,
      itemId: 'helmet',
      amount: 1,
    })

    expect(result.removedAmount).toBe(1)
    expect(result.slots[0]).toBeNull()
  })

  it('leaves a partial stack when removing less than the slot amount', () => {
    const slots: InventorySlot[] = [testInventorySlot('palm-log', 10)]

    const result = removeAmountFromSlot({
      slots,
      slotIndex: 0,
      itemId: 'palm-log',
      amount: 4,
    })

    expect(result.removedAmount).toBe(4)
    expect(result.slots[0]).toMatchObject({ amount: 6, item: { id: 'palm-log' } })
  })

  it('returns removedAmount zero when item id does not match', () => {
    const slots: InventorySlot[] = [testInventorySlot('helmet', 1)]

    const result = removeAmountFromSlot({
      slots,
      slotIndex: 0,
      itemId: 'ring',
      amount: 1,
    })

    expect(result.removedAmount).toBe(0)
    expect(result.slots[0]?.item.id).toBe('helmet')
  })
})