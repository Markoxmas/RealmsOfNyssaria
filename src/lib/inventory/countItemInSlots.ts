import type { InventorySlot } from '@/types/inventory/inventorySlot'

/** Total amount of an item across all inventory slots (matched by template id). */
export function countItemInSlots(slots: InventorySlot[], itemId: string): number {
  let total = 0

  for (const slot of slots) {
    if (slot?.item.id === itemId) {
      total += slot.amount
    }
  }

  return total
}