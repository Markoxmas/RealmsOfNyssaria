import type { GemInventoryEntry } from '@/types/inventory/gemInventoryEntry'
import type { InventorySlot } from '@/types/inventory/inventorySlot'
import type { Item } from '@/types/items/item'

/** Returns every gem item currently stored in inventory slots. */
export function getGemInventoryEntries(
  slots: InventorySlot[],
  itemsById: Record<string, Item>,
): GemInventoryEntry[] {
  return slots.flatMap((slot, inventorySlotIndex) => {
    if (slot === null) {
      return []
    }

    const item = itemsById[slot.itemId]
    if (!item || item.type !== 'gem') {
      return []
    }

    return [
      {
        inventorySlotIndex,
        itemId: slot.itemId,
        amount: slot.amount,
        item,
      },
    ]
  })
}