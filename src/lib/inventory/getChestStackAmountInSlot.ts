import type { InventorySlot } from '@/types/inventory/inventorySlot'

export function getChestStackAmountInSlot(
  slots: readonly (InventorySlot | null)[],
  inventorySlotIndex: number,
  chestItemId: string,
): number {
  const slot = slots[inventorySlotIndex]
  if (!slot || slot.item.type !== 'chest' || slot.item.id !== chestItemId) {
    return 0
  }

  return slot.amount
}