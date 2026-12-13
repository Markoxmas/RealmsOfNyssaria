import { describe, expect, it } from 'vitest'
import { testInventorySlot } from '../../helpers/inventoryTestFixtures'
import { countItemInSlots } from '@/lib/inventory/countItemInSlots'
import type { InventorySlot } from '@/types/inventory/inventorySlot'

describe('countItemInSlots', () => {
  it('sums amounts across all matching stacks', () => {
    const slots: InventorySlot[] = [
      testInventorySlot('palm-log', 4),
      testInventorySlot('sand-ore', 2),
      testInventorySlot('palm-log', 6),
    ]

    expect(countItemInSlots(slots, 'palm-log')).toBe(10)
    expect(countItemInSlots(slots, 'sand-ore')).toBe(2)
  })

  it('returns zero when the item is not present', () => {
    expect(countItemInSlots([null, testInventorySlot('helmet', 1)], 'palm-log')).toBe(0)
  })
})