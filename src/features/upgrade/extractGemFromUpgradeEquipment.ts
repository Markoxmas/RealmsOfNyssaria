import type { AppThunk } from '@/app/store'
import { equipmentGemExtracted } from '@/features/inventory/equipmentGemExtracted'
import { compactEquipmentGemSockets } from '@/lib/upgrade/compactEquipmentGemSockets'
import { defaultItemsById } from '@/config/default/loaders/items'
import { getEquipmentAtUpgradeLocation } from '@/lib/upgrade/getEquipmentAtUpgradeLocation'
import type { UpgradeEquipmentLocation } from '@/types/upgrade/upgradeEquipmentLocation'

export function extractGemFromUpgradeEquipment(args: {
  location: UpgradeEquipmentLocation
  gemSlotIndex: number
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

    const compactGems = compactEquipmentGemSockets(equipmentItem.gems, equipmentItem.gemSlots)
    const gemId = compactGems[args.gemSlotIndex]
    if (!gemId || defaultItemsById[gemId]?.type !== 'gem') {
      return
    }

    dispatch(
      equipmentGemExtracted({
        location: args.location,
        equipmentItemId: equipmentItem.id,
        gemSlotIndex: args.gemSlotIndex,
        gemId,
      }),
    )
  }
}
