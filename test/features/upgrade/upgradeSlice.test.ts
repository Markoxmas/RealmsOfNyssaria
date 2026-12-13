import { describe, expect, it } from 'vitest'
import { createEmptyEquipment } from '@/lib/character/createEmptyEquipment'
import { testEquippedSlot, testInventorySlot } from '../../helpers/inventoryTestFixtures'
import upgradeReducer, {
  selectUpgradeSelectedEquipmentEntry,
  selectUpgradeSelectedLocation,
  upgradeEquipmentSelectionChosen,
} from '@/features/upgrade/upgradeSlice'

describe('upgradeReducer', () => {
  describe('upgradeEquipmentSelectionChosen', () => {
    it('stores the chosen inventory location', () => {
      const next = upgradeReducer(
        undefined,
        upgradeEquipmentSelectionChosen({
          location: { kind: 'inventory', inventorySlotIndex: 3 },
        }),
      )

      expect(next.selectedLocation).toEqual({ kind: 'inventory', inventorySlotIndex: 3 })
    })

    it('stores the chosen worn equipment location', () => {
      const next = upgradeReducer(
        undefined,
        upgradeEquipmentSelectionChosen({
          location: { kind: 'equipped', slotId: 'mainHand' },
        }),
      )

      expect(next.selectedLocation).toEqual({ kind: 'equipped', slotId: 'mainHand' })
    })

    it('clears the selection when location is null', () => {
      const state = upgradeReducer(
        undefined,
        upgradeEquipmentSelectionChosen({
          location: { kind: 'inventory', inventorySlotIndex: 2 },
        }),
      )
      const next = upgradeReducer(state, upgradeEquipmentSelectionChosen({ location: null }))

      expect(next.selectedLocation).toBeNull()
    })
  })

  describe('selectUpgradeSelectedEquipmentEntry', () => {
    it('resolves equipment from the chosen inventory slot', () => {
      const helmetSlot = testInventorySlot('helmet', 1)
      const state = {
        upgrade: {
          selectedLocation: { kind: 'inventory' as const, inventorySlotIndex: 0 },
        },
        inventory: {
          slots: [helmetSlot],
        },
        character: { character: { equipment: createEmptyEquipment() } },
      }

      expect(selectUpgradeSelectedLocation(state)).toEqual({
        kind: 'inventory',
        inventorySlotIndex: 0,
      })
      expect(selectUpgradeSelectedEquipmentEntry(state)).toMatchObject({
        location: { kind: 'inventory', inventorySlotIndex: 0 },
        itemId: 'helmet',
        item: { id: 'helmet', type: 'equipment' },
      })
    })

    it('resolves equipment from a worn slot', () => {
      const equipment = createEmptyEquipment()
      equipment.mainHand = testEquippedSlot('sword')
      const state = {
        upgrade: {
          selectedLocation: { kind: 'equipped' as const, slotId: 'mainHand' as const },
        },
        inventory: { slots: [] },
        character: { character: { equipment } },
      }

      expect(selectUpgradeSelectedEquipmentEntry(state)).toMatchObject({
        location: { kind: 'equipped', slotId: 'mainHand' },
        itemId: 'sword',
      })
    })

    it('returns null when the inventory slot is empty or not equipment', () => {
      const emptySlotState = {
        upgrade: {
          selectedLocation: { kind: 'inventory' as const, inventorySlotIndex: 0 },
        },
        inventory: { slots: [null] },
        character: { character: { equipment: createEmptyEquipment() } },
      }
      const wrongItemState = {
        upgrade: {
          selectedLocation: { kind: 'inventory' as const, inventorySlotIndex: 0 },
        },
        inventory: { slots: [testInventorySlot('palm-log', 1)] },
        character: { character: { equipment: createEmptyEquipment() } },
      }

      expect(selectUpgradeSelectedEquipmentEntry(emptySlotState)).toBeNull()
      expect(selectUpgradeSelectedEquipmentEntry(wrongItemState)).toBeNull()
    })
  })
})
