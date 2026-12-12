import type { AppThunk } from '@/app/store'
import { defaultItemsById } from '@/config/default/loaders/items'
import { equipmentGemExtracted } from '@/features/inventory/equipmentGemExtracted'
import { getEffectiveEquipmentCustomization } from '@/lib/items/getEffectiveEquipmentCustomization'

export function extractGemFromUpgradeEquipment(args: {
  equipmentInventorySlotIndex: number
  gemSlotIndex: number
}): AppThunk {
  return (dispatch, getState) => {
    const equipmentSlot = getState().inventory.slots[args.equipmentInventorySlotIndex]
    if (!equipmentSlot || equipmentSlot.amount < 1) {
      return
    }

    const baseItem = defaultItemsById[equipmentSlot.itemId]
    if (!baseItem || baseItem.type !== 'equipment') {
      return
    }

    const effective = getEffectiveEquipmentCustomization(
      baseItem,
      equipmentSlot.equipmentCustomization,
    )
    const gemId = effective.gems[args.gemSlotIndex]
    if (!gemId || defaultItemsById[gemId]?.type !== 'gem') {
      return
    }

    dispatch(
      equipmentGemExtracted({
        equipmentInventorySlotIndex: args.equipmentInventorySlotIndex,
        equipmentItemId: equipmentSlot.itemId,
        gemSlotIndex: args.gemSlotIndex,
      }),
    )
  }
}