import { describe, expect, it } from 'vitest'
import { testInventorySlot } from '../../helpers/inventoryTestFixtures'
import upgradeReducer, {
  selectUpgradeSelectedEquipmentEntry,
  selectUpgradeSelectedInventorySlotIndex,
  upgradeEquipmentSelectionChosen,
} from '@/features/upgrade/upgradeSlice'

describe('upgradeReducer', () => {
  describe('upgradeEquipmentSelectionChosen', () => {
    it('stores the chosen inventory slot index', () => {
      const next = upgradeReducer(undefined, upgradeEquipmentSelectionChosen({ inventorySlotIndex: 3 }))

      expect(next.selectedInventorySlotIndex).toBe(3)
    })

    it('clears the selection when inventory slot index is null', () => {
      const state = upgradeReducer(undefined, upgradeEquipmentSelectionChosen({ inventorySlotIndex: 2 }))
      const next = upgradeReducer(state, upgradeEquipmentSelectionChosen({ inventorySlotIndex: null }))

      expect(next.selectedInventorySlotIndex).toBeNull()
    })
  })

  describe('selectUpgradeSelectedEquipmentEntry', () => {
    it('resolves the equipment item at the chosen slot', () => {
      const helmetSlot = testInventorySlot('helmet', 1)
      const state = {
        upgrade: { selectedInventorySlotIndex: 0 },
        inventory: {
          slots: [helmetSlot],
        },
      }

      expect(selectUpgradeSelectedInventorySlotIndex(state)).toBe(0)
      expect(selectUpgradeSelectedEquipmentEntry(state)).toMatchObject({
        inventorySlotIndex: 0,
        itemId: 'helmet',
        item: { id: 'helmet', type: 'equipment' },
      })
    })

    it('returns null when the slot is empty or not equipment', () => {
      const emptySlotState = {
        upgrade: { selectedInventorySlotIndex: 0 },
        inventory: { slots: [null] },
      }
      const wrongItemState = {
        upgrade: { selectedInventorySlotIndex: 0 },
        inventory: { slots: [testInventorySlot('palm-log', 1)] },
      }

      expect(selectUpgradeSelectedEquipmentEntry(emptySlotState)).toBeNull()
      expect(selectUpgradeSelectedEquipmentEntry(wrongItemState)).toBeNull()
    })
  })
})