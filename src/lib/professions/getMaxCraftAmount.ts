import { countItemInSlots } from '@/lib/inventory/countItemInSlots'
import type { CraftStack } from '@/types/professions/craftStack'
import type { InventorySlot } from '@/types/inventory/inventorySlot'

/** How many full crafts the inventory can currently support. */
export function getMaxCraftAmount(
  slots: InventorySlot[],
  materials: CraftStack[],
): number {
  if (materials.length === 0) {
    return 0
  }

  let maxAmount = Number.POSITIVE_INFINITY

  for (const material of materials) {
    const available = countItemInSlots(slots, material.id)
    const craftsFromMaterial = Math.floor(available / material.amount)
    maxAmount = Math.min(maxAmount, craftsFromMaterial)
  }

  return Number.isFinite(maxAmount) ? maxAmount : 0
}
