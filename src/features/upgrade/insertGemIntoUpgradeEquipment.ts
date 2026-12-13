import type { AppThunk } from '@/app/store'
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
    if (!equipmentSlot || equipmentSlot.amount < 1 || equipmentSlot.item.type !== 'equipment') {
      return
    }

    const gemSlot = state.inventory.slots[args.gemInventorySlotIndex]
    if (!gemSlot || gemSlot.item.id !== args.gemId || gemSlot.amount < 1 || gemSlot.item.type !== 'gem') {
      return
    }

    if (!canInsertGemIntoEquipment(equipmentSlot.item)) {
      return
    }

    dispatch(
      equipmentGemInserted({
        equipmentInventorySlotIndex: args.equipmentInventorySlotIndex,
        equipmentItemId: equipmentSlot.item.id,
        gemInventorySlotIndex: args.gemInventorySlotIndex,
        gemId: args.gemId,
      }),
    )
  }
}