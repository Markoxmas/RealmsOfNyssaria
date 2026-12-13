import { describe, expect, it } from 'vitest'
import { createEmptyEquipment } from '@/lib/character/createEmptyEquipment'
import { getUpgradeEquipmentEntries } from '@/lib/upgrade/getUpgradeEquipmentEntries'
import { testEquippedSlot, testInventorySlot } from '../../helpers/inventoryTestFixtures'

describe('getUpgradeEquipmentEntries', () => {
  it('lists worn gear before inventory equipment', () => {
    const equipment = createEmptyEquipment()
    equipment.mainHand = testEquippedSlot('sword')
    const slots = [testInventorySlot('helmet', 1), null]

    const entries = getUpgradeEquipmentEntries(slots, equipment)

    expect(entries.map((entry) => entry.itemId)).toEqual(['sword', 'helmet'])
    expect(entries[0]?.location).toEqual({ kind: 'equipped', slotId: 'mainHand' })
    expect(entries[1]?.location).toEqual({ kind: 'inventory', inventorySlotIndex: 0 })
  })
})
