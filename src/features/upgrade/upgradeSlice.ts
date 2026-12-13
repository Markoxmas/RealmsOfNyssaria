import { createSlice, type PayloadAction } from '@reduxjs/toolkit'
import { getEquipmentAtUpgradeLocation } from '@/lib/upgrade/getEquipmentAtUpgradeLocation'
import type { CharacterEquipment } from '@/types/character/characterEquipment'
import type { InventorySlot } from '@/types/inventory/inventorySlot'
import type { UpgradeEquipmentEntry } from '@/types/upgrade/upgradeEquipmentEntry'
import type { UpgradeEquipmentLocation } from '@/types/upgrade/upgradeEquipmentLocation'

export type UpgradeState = {
  /** Chosen Upgrade target, or null when the picker square is empty. */
  selectedLocation: UpgradeEquipmentLocation | null
}

const initialState: UpgradeState = {
  selectedLocation: null,
}

type UpgradeEquipmentSelectionChosenPayload = {
  location: UpgradeEquipmentLocation | null
}

const upgradeSlice = createSlice({
  name: 'upgrade',
  initialState,
  reducers: {
    upgradeEquipmentSelectionChosen(
      state,
      action: PayloadAction<UpgradeEquipmentSelectionChosenPayload>,
    ) {
      state.selectedLocation = action.payload.location
    },
  },
})

export const { upgradeEquipmentSelectionChosen } = upgradeSlice.actions

export const selectUpgradeSelectedLocation = (state: { upgrade: UpgradeState }) =>
  state.upgrade.selectedLocation

export function selectUpgradeSelectedEquipmentEntry(state: {
  upgrade: UpgradeState
  inventory: { slots: InventorySlot[] }
  character: { character: { equipment: CharacterEquipment } }
}): UpgradeEquipmentEntry | null {
  const location = state.upgrade.selectedLocation
  if (location === null) {
    return null
  }

  const item = getEquipmentAtUpgradeLocation(
    location,
    state.inventory.slots,
    state.character.character.equipment,
  )
  if (!item) {
    return null
  }

  return {
    location,
    itemId: item.id,
    amount: 1,
    item,
  }
}

export default upgradeSlice.reducer
