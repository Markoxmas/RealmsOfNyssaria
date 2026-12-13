import type { AppThunk } from '@/app/store'
import { equipmentGemExtracted } from '@/features/inventory/equipmentGemExtracted'
import { compactEquipmentGemSockets } from '@/lib/upgrade/compactEquipmentGemSockets'
import { defaultItemsById } from '@/config/default/loaders/items'

export function extractGemFromUpgradeEquipment(args: {
  equipmentInventorySlotIndex: number
  gemSlotIndex: number
}): AppThunk {
  return (dispatch, getState) => {
    const equipmentSlot = getState().inventory.slots[args.equipmentInventorySlotIndex]
    if (!equipmentSlot || equipmentSlot.amount < 1 || equipmentSlot.item.type !== 'equipment') {
      return
    }

    const compactGems = compactEquipmentGemSockets(
      equipmentSlot.item.gems,
      equipmentSlot.item.gemSlots,
    )
    const gemId = compactGems[args.gemSlotIndex]
    if (!gemId || defaultItemsById[gemId]?.type !== 'gem') {
      return
    }

    dispatch(
      equipmentGemExtracted({
        equipmentInventorySlotIndex: args.equipmentInventorySlotIndex,
        equipmentItemId: equipmentSlot.item.id,
        gemSlotIndex: args.gemSlotIndex,
      }),
    )
  }
}