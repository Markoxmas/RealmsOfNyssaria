import { canFuseEquipment } from '@/lib/upgrade/getEquipmentFusionCap'
import type { EquipmentItem, Item } from '@/types/items/item'
import type { UpgradeEquipmentLocation } from '@/types/upgrade/upgradeEquipmentLocation'

export function canFuseDonorIntoKeeperEquipment(args: {
  keeper: EquipmentItem
  donor: EquipmentItem
  keeperLocation: UpgradeEquipmentLocation
  donorInventorySlotIndex: number
  itemsById: Record<string, Item>
}): boolean {
  if (args.donor.id !== args.keeper.id) {
    return false
  }

  if (
    args.keeperLocation.kind === 'inventory' &&
    args.keeperLocation.inventorySlotIndex === args.donorInventorySlotIndex
  ) {
    return false
  }

  if (!canFuseEquipment(args.keeper, args.itemsById)) {
    return false
  }

  return true
}