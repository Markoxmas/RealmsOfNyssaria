import { describe, expect, it } from 'vitest'
import { testInventorySlot } from '../../helpers/inventoryTestFixtures'
import { getEquipmentInventoryEntries } from '@/lib/inventory/getEquipmentInventoryEntries'
import type { InventorySlot } from '@/types/inventory/inventorySlot'

describe('getEquipmentInventoryEntries', () => {
  it('returns only inventory slots that hold equipment items', () => {
    const slots: InventorySlot[] = [
      testInventorySlot('helmet', 1),
      testInventorySlot('palm-log', 5),
      null,
    ]

    const entries = getEquipmentInventoryEntries(slots)

    expect(entries).toHaveLength(1)
    expect(entries[0]).toMatchObject({
      inventorySlotIndex: 0,
      itemId: 'helmet',
      amount: 1,
      item: { id: 'helmet', type: 'equipment' },
    })
  })
})