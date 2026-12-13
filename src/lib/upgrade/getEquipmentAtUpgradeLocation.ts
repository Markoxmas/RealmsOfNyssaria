import type { CharacterEquipment } from '@/types/character/characterEquipment'
import type { InventorySlot } from '@/types/inventory/inventorySlot'
import type { EquipmentItem } from '@/types/items/item'
import type { UpgradeEquipmentLocation } from '@/types/upgrade/upgradeEquipmentLocation'

export function getEquipmentAtUpgradeLocation(
  location: UpgradeEquipmentLocation,
  slots: InventorySlot[],
  equipment: CharacterEquipment,
): EquipmentItem | undefined {
  if (location.kind === 'inventory') {
    const slot = slots[location.inventorySlotIndex]
    if (!slot || slot.amount < 1 || slot.item.type !== 'equipment') {
      return undefined
    }

    return slot.item
  }

  return equipment[location.slotId]?.item
}
