import type { InventorySlot } from '@/types/inventory/inventorySlot'

/** Total amount of an item across all inventory slots. */
export function countItemInSlots(slots: InventorySlot[], itemId: string): number {
  let total = 0

  for (const slot of slots) {
    if (slot?.itemId === itemId) {
      total += slot.amount
    }
  }

  return total
}
