import { describe, expect, it } from 'vitest'
import { getFilteredInventorySlotEntries } from '@/lib/inventory/getFilteredInventorySlotEntries'
import { testInventorySlot } from '../../helpers/inventoryTestFixtures'
import type { InventorySlot } from '@/types/inventory/inventorySlot'

describe('getFilteredInventorySlotEntries', () => {
  it('returns filled slots of the given type with real indices', () => {
    const slots: InventorySlot[] = [
      testInventorySlot('helmet', 1),
      testInventorySlot('palm-log', 5),
      null,
      testInventorySlot('food-ration', 10),
    ]

    const equipment = getFilteredInventorySlotEntries(slots, 'equipment')
    expect(equipment).toHaveLength(1)
    expect(equipment[0]?.inventorySlotIndex).toBe(0)
    expect(equipment[0]?.slot.item.id).toBe('helmet')

    const profession = getFilteredInventorySlotEntries(slots, 'profession')
    expect(profession).toHaveLength(1)
    expect(profession[0]?.inventorySlotIndex).toBe(1)
    expect(profession[0]?.slot.item.id).toBe('palm-log')
  })
})