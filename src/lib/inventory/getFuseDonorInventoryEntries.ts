import { canFuseDonorIntoKeeperEquipment } from '@/lib/upgrade/canFuseDonorIntoKeeperEquipment'
import type { FuseDonorInventoryEntry } from '@/types/inventory/fuseDonorInventoryEntry'
import type { InventorySlot } from '@/types/inventory/inventorySlot'
import type { EquipmentItem, Item } from '@/types/items/item'
import type { UpgradeEquipmentLocation } from '@/types/upgrade/upgradeEquipmentLocation'

/** Inventory equipment that can be consumed to fuse into the chosen keeper piece. */
export function getFuseDonorInventoryEntries(
  slots: InventorySlot[],
  keeper: EquipmentItem,
  keeperLocation: UpgradeEquipmentLocation,
  itemsById: Record<string, Item>,
): FuseDonorInventoryEntry[] {
  return slots.flatMap((slot, inventorySlotIndex) => {
    if (slot === null || slot.item.type !== 'equipment' || slot.amount < 1) {
      return []
    }

    if (
      !canFuseDonorIntoKeeperEquipment({
        keeper,
        donor: slot.item,
        keeperLocation,
        donorInventorySlotIndex: inventorySlotIndex,
        itemsById,
      })
    ) {
      return []
    }

    return [
      {
        inventorySlotIndex,
        itemId: slot.item.id,
        amount: slot.amount,
        item: slot.item,
      },
    ]
  })
}