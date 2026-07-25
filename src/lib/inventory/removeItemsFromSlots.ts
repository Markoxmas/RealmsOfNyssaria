import type { InventorySlot } from '@/types/inventory/inventorySlot'

/**
 * Removes `amount` of `itemId` from inventory, draining stacks from the start.
 * Returns null when there are not enough units.
 */
export function removeItemsFromSlots(args: {
  slots: InventorySlot[]
  itemId: string
  amount: number
}): InventorySlot[] | null {
  if (args.amount <= 0) {
    return args.slots
  }

  let remaining = args.amount
  const slots = args.slots.map((slot) => (slot ? { ...slot } : null))

  for (let index = 0; index < slots.length; index += 1) {
    if (remaining <= 0) {
      break
    }

    const slot = slots[index]
    if (!slot || slot.itemId !== args.itemId) {
      continue
    }

    const removed = Math.min(slot.amount, remaining)
    const nextAmount = slot.amount - removed
    slots[index] = nextAmount > 0 ? { itemId: slot.itemId, amount: nextAmount } : null
    remaining -= removed
  }

  if (remaining > 0) {
    return null
  }

  return slots
}
