import type { EquipmentInventoryEntry } from '@/types/inventory/equipmentInventoryEntry'
import type { InventorySlot } from '@/types/inventory/inventorySlot'

/** Returns every equipment item currently stored in inventory slots. */
export function getEquipmentInventoryEntries(slots: InventorySlot[]): EquipmentInventoryEntry[] {
  return slots.flatMap((slot, inventorySlotIndex) => {
    if (slot === null || slot.item.type !== 'equipment') {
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