import { cloneItem } from '@/lib/items/cloneItem'
import type { InventorySlot } from '@/types/inventory/inventorySlot'

/**
 * Removes up to `amount` from a specific inventory slot.
 * Clears the slot when its remaining amount reaches 0.
 * Returns how many units were removed.
 */
export function removeAmountFromSlot(args: {
  slots: InventorySlot[]
  slotIndex: number
  itemId: string
  amount: number
}): { slots: InventorySlot[]; removedAmount: number } {
  if (args.amount <= 0) {
    return { slots: args.slots, removedAmount: 0 }
  }

  const slot = args.slots[args.slotIndex]
  if (!slot || slot.item.id !== args.itemId) {
    return { slots: args.slots, removedAmount: 0 }
  }

  const slots = args.slots.map((entry) =>
    entry ? { item: cloneItem(entry.item), amount: entry.amount } : null,
  )
  const target = slots[args.slotIndex]
  if (!target) {
    return { slots: args.slots, removedAmount: 0 }
  }

  const removedAmount = Math.min(target.amount, args.amount)
  const remaining = target.amount - removedAmount

  slots[args.slotIndex] =
    remaining > 0
      ? {
          item: target.item,
          amount: remaining,
        }
      : null

  return { slots, removedAmount }
}