import type { AppThunk } from '@/app/store'
import { equipmentGemInserted } from '@/features/inventory/equipmentGemInserted'
import { canInsertGemIntoEquipment } from '@/lib/upgrade/canInsertGemIntoEquipment'
import { getEquipmentAtUpgradeLocation } from '@/lib/upgrade/getEquipmentAtUpgradeLocation'
import type { UpgradeEquipmentLocation } from '@/types/upgrade/upgradeEquipmentLocation'

export function insertGemIntoUpgradeEquipment(args: {
  location: UpgradeEquipmentLocation
  gemInventorySlotIndex: number
  gemId: string
}): AppThunk {
  return (dispatch, getState) => {
    const state = getState()
    const equipmentItem = getEquipmentAtUpgradeLocation(
      args.location,
      state.inventory.slots,
      state.character.character.equipment,
    )
    if (!equipmentItem) {
      return
    }

    const gemSlot = state.inventory.slots[args.gemInventorySlotIndex]
    if (!gemSlot || gemSlot.item.id !== args.gemId || gemSlot.amount < 1 || gemSlot.item.type !== 'gem') {
      return
    }

    if (!canInsertGemIntoEquipment(equipmentItem)) {
      return
    }

    dispatch(
      equipmentGemInserted({
        location: args.location,
        equipmentItemId: equipmentItem.id,
        gemInventorySlotIndex: args.gemInventorySlotIndex,
        gemId: args.gemId,
      }),
    )
  }
}
