import { describe, expect, it } from 'vitest'
import { createEmptyEquipment } from '@/lib/character/createEmptyEquipment'
import { getEquipmentAtUpgradeLocation } from '@/lib/upgrade/getEquipmentAtUpgradeLocation'
import { testEquippedSlot, testInventorySlot } from '../../helpers/inventoryTestFixtures'

describe('getEquipmentAtUpgradeLocation', () => {
  it('returns the inventory equipment at the slot index', () => {
    const item = getEquipmentAtUpgradeLocation(
      { kind: 'inventory', inventorySlotIndex: 0 },
      [testInventorySlot('helmet', 1)],
      createEmptyEquipment(),
    )

    expect(item?.id).toBe('helmet')
  })

  it('returns the worn equipment at the character slot', () => {
    const equipment = createEmptyEquipment()
    equipment.head = testEquippedSlot('helmet')

    const item = getEquipmentAtUpgradeLocation(
      { kind: 'equipped', slotId: 'head' },
      [],
      equipment,
    )

    expect(item?.id).toBe('helmet')
  })
})
