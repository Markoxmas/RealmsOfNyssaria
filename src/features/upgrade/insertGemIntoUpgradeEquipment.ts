import type { AppThunk } from '@/app/store'
import { defaultItemsById } from '@/config/default/loaders/items'
import { equipmentGemInserted } from '@/features/inventory/equipmentGemInserted'
import { canInsertGemIntoEquipment } from '@/lib/upgrade/canInsertGemIntoEquipment'

export function insertGemIntoUpgradeEquipment(args: {
  equipmentInventorySlotIndex: number
  gemInventorySlotIndex: number
  gemId: string
}): AppThunk {
  return (dispatch, getState) => {
    const state = getState()
    const equipmentSlot = state.inventory.slots[args.equipmentInventorySlotIndex]
    if (!equipmentSlot || equipmentSlot.amount < 1) {
      return
    }

    const gemSlot = state.inventory.slots[args.gemInventorySlotIndex]
    if (!gemSlot || gemSlot.itemId !== args.gemId || gemSlot.amount < 1) {
      return
    }

    const equipmentItem = defaultItemsById[equipmentSlot.itemId]
    const gemItem = defaultItemsById[args.gemId]
    if (
      !equipmentItem ||
      equipmentItem.type !== 'equipment' ||
      !gemItem ||
      gemItem.type !== 'gem'
    ) {
      return
    }

    if (
      !canInsertGemIntoEquipment(equipmentItem, equipmentSlot.equipmentCustomization)
    ) {
      return
    }

    dispatch(
      equipmentGemInserted({
        equipmentInventorySlotIndex: args.equipmentInventorySlotIndex,
        equipmentItemId: equipmentSlot.itemId,
        gemInventorySlotIndex: args.gemInventorySlotIndex,
        gemId: args.gemId,
      }),
    )
  }
}