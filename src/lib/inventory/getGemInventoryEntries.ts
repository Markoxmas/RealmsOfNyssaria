import type { GemInventoryEntry } from '@/types/inventory/gemInventoryEntry'
import type { InventorySlot } from '@/types/inventory/inventorySlot'

/** Returns every gem item currently stored in inventory slots. */
export function getGemInventoryEntries(slots: InventorySlot[]): GemInventoryEntry[] {
  return slots.flatMap((slot, inventorySlotIndex) => {
    if (slot === null || slot.item.type !== 'gem') {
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