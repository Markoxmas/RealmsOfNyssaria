import { createSlice, type PayloadAction } from '@reduxjs/toolkit'
import type { EquipmentInventoryEntry } from '@/types/inventory/equipmentInventoryEntry'
import type { InventorySlot } from '@/types/inventory/inventorySlot'

export type UpgradeState = {
  /** Inventory slot index of the equipment chosen for upgrading, or null when empty. */
  selectedInventorySlotIndex: number | null
}

const initialState: UpgradeState = {
  selectedInventorySlotIndex: null,
}

type UpgradeEquipmentSelectionChosenPayload = {
  inventorySlotIndex: number | null
}

const upgradeSlice = createSlice({
  name: 'upgrade',
  initialState,
  reducers: {
    upgradeEquipmentSelectionChosen(
      state,
      action: PayloadAction<UpgradeEquipmentSelectionChosenPayload>,
    ) {
      state.selectedInventorySlotIndex = action.payload.inventorySlotIndex
    },
  },
})

export const { upgradeEquipmentSelectionChosen } = upgradeSlice.actions

export const selectUpgradeSelectedInventorySlotIndex = (state: {
  upgrade: UpgradeState
}) => state.upgrade.selectedInventorySlotIndex

export function selectUpgradeSelectedEquipmentEntry(state: {
  upgrade: UpgradeState
  inventory: { slots: InventorySlot[] }
}): EquipmentInventoryEntry | null {
  const slotIndex = state.upgrade.selectedInventorySlotIndex
  if (slotIndex === null) {
    return null
  }

  const slot = state.inventory.slots[slotIndex]
  if (!slot || slot.amount < 1 || slot.item.type !== 'equipment') {
    return null
  }

  return {
    inventorySlotIndex: slotIndex,
    itemId: slot.item.id,
    amount: slot.amount,
    item: slot.item,
  }
}

export default upgradeSlice.reducer