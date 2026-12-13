import { equipmentSlotIds } from '@/lib/character/equipmentSlotIds'
import { getEquipmentInventoryEntries } from '@/lib/inventory/getEquipmentInventoryEntries'
import type { CharacterEquipment } from '@/types/character/characterEquipment'
import type { InventorySlot } from '@/types/inventory/inventorySlot'
import type { UpgradeEquipmentEntry } from '@/types/upgrade/upgradeEquipmentEntry'

/** Worn gear first, then equipment still in inventory. */
export function getUpgradeEquipmentEntries(
  slots: InventorySlot[],
  equipment: CharacterEquipment,
): UpgradeEquipmentEntry[] {
  const worn: UpgradeEquipmentEntry[] = []

  for (const slotId of equipmentSlotIds) {
    const slot = equipment[slotId]
    if (!slot) {
      continue
    }

    worn.push({
      location: { kind: 'equipped', slotId },
      itemId: slot.item.id,
      amount: 1,
      item: slot.item,
    })
  }

  const bag: UpgradeEquipmentEntry[] = getEquipmentInventoryEntries(slots).map((entry) => ({
    location: { kind: 'inventory', inventorySlotIndex: entry.inventorySlotIndex },
    itemId: entry.itemId,
    amount: entry.amount,
    item: entry.item,
  }))

  return [...worn, ...bag]
}
