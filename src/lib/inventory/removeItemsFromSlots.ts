import { cloneItem } from '@/lib/items/cloneItem'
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
  const slots = args.slots.map((slot) =>
    slot ? { item: cloneItem(slot.item), amount: slot.amount } : null,
  )

  for (let index = 0; index < slots.length; index += 1) {
    if (remaining <= 0) {
      break
    }

    const slot = slots[index]
    if (!slot || slot.item.id !== args.itemId) {
      continue
    }

    const removed = Math.min(slot.amount, remaining)
    const nextAmount = slot.amount - removed
    slots[index] = nextAmount > 0 ? { item: slot.item, amount: nextAmount } : null
    remaining -= removed
  }

  if (remaining > 0) {
    return null
  }

  return slots
}