import type { AppThunk } from '@/app/store'
import { defaultItemsById } from '@/config/default/loaders/items'
import { equipmentFused } from '@/features/inventory/equipmentFused'
import { canFuseDonorIntoKeeperEquipment } from '@/lib/upgrade/canFuseDonorIntoKeeperEquipment'
import { getEquipmentAtUpgradeLocation } from '@/lib/upgrade/getEquipmentAtUpgradeLocation'
import type { UpgradeEquipmentLocation } from '@/types/upgrade/upgradeEquipmentLocation'

export function fuseUpgradeEquipment(args: {
  location: UpgradeEquipmentLocation
  donorInventorySlotIndex: number
  donorItemId: string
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

    const donorSlot = state.inventory.slots[args.donorInventorySlotIndex]
    if (
      !donorSlot ||
      donorSlot.item.id !== args.donorItemId ||
      donorSlot.amount < 1 ||
      donorSlot.item.type !== 'equipment'
    ) {
      return
    }

    if (
      !canFuseDonorIntoKeeperEquipment({
        keeper: equipmentItem,
        donor: donorSlot.item,
        keeperLocation: args.location,
        donorInventorySlotIndex: args.donorInventorySlotIndex,
        itemsById: defaultItemsById,
      })
    ) {
      return
    }

    dispatch(
      equipmentFused({
        location: args.location,
        equipmentItemId: equipmentItem.id,
        donorInventorySlotIndex: args.donorInventorySlotIndex,
        donorItemId: args.donorItemId,
      }),
    )
  }
}