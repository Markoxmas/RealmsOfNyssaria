import { resolveInventorySlotItem } from '@/lib/inventory/resolveInventorySlotItem'
import type { EquipmentInventoryEntry } from '@/types/inventory/equipmentInventoryEntry'
import type { InventorySlot } from '@/types/inventory/inventorySlot'
import type { EquipmentItem, Item } from '@/types/items/item'

/** Returns every equipment item currently stored in inventory slots. */
export function getEquipmentInventoryEntries(
  slots: InventorySlot[],
  itemsById: Record<string, Item>,
): EquipmentInventoryEntry[] {
  return slots.flatMap((slot, inventorySlotIndex) => {
    if (slot === null) {
      return []
    }

    const item = resolveInventorySlotItem(slot, itemsById)
    if (!item || item.type !== 'equipment') {
      return []
    }

    return [
      {
        inventorySlotIndex,
        itemId: slot.itemId,
        amount: slot.amount,
        item: item as EquipmentItem,
      },
    ]
  })
}