import type { ConsumableInventoryEntry } from '@/types/inventory/consumableInventoryEntry'
import type { InventorySlot } from '@/types/inventory/inventorySlot'

/** Inventory stacks that hold consumable items. */
export function getConsumableInventoryEntries(slots: InventorySlot[]): ConsumableInventoryEntry[] {
  return slots.flatMap((slot, inventorySlotIndex) => {
    if (slot === null || slot.item.type !== 'consumable') {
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