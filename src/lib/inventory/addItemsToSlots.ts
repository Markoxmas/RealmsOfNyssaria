import { cloneItem } from '@/lib/items/cloneItem'
import type { InventorySlot } from '@/types/inventory/inventorySlot'
import type { Item } from '@/types/items/item'

export type AddItemsToSlotsResult = {
  slots: InventorySlot[]
  /** How many units were actually placed (may be less than requested if inventory is full). */
  addedAmount: number
}

/**
 * Places `amount` of `item` into inventory slots.
 * Fills existing non-full stacks with the same template id first, then empty slots.
 * With maxStack 1, each unit gets a cloned item (equipment).
 */
export function addItemsToSlots(args: {
  slots: InventorySlot[]
  item: Item
  amount: number
  maxStack: number
}): AddItemsToSlotsResult {
  if (args.amount <= 0) {
    return { slots: args.slots, addedAmount: 0 }
  }

  const slots = args.slots.map((slot) => (slot ? { ...slot, item: cloneItem(slot.item) } : null))
  let remaining = args.amount
  const maxStack = args.maxStack
  const templateId = args.item.id

  for (const slot of slots) {
    if (remaining <= 0) {
      break
    }

    if (slot === null || slot.item.id !== templateId || slot.amount >= maxStack) {
      continue
    }

    const space = maxStack - slot.amount
    const moved = Math.min(space, remaining)
    slot.amount += moved
    remaining -= moved
  }

  while (remaining > 0) {
    const emptyIndex = slots.findIndex((slot) => slot === null)
    if (emptyIndex === -1) {
      break
    }

    const moved = Math.min(maxStack, remaining)
    slots[emptyIndex] = {
      item: cloneItem(args.item),
      amount: moved,
    }
    remaining -= moved
  }

  return {
    slots,
    addedAmount: args.amount - remaining,
  }
}