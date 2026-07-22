import type { InventorySlot } from '@/types/inventory/inventorySlot'
import type { ItemStackRules } from '@/lib/inventory/getItemStackRules'

export type AddItemsToSlotsResult = {
  slots: InventorySlot[]
  /** How many units were actually placed (may be less than requested if inventory is full). */
  addedAmount: number
}

/**
 * Places `amount` of `itemId` into inventory slots.
 * Stackable: fills existing non-full stacks first, then empty slots (ignores full stacks).
 * Non-stackable: always uses a new empty slot per unit.
 * Leftover units that do not fit are not placed.
 */
export function addItemsToSlots(args: {
  slots: InventorySlot[]
  itemId: string
  amount: number
  stackRules: ItemStackRules
}): AddItemsToSlotsResult {
  if (args.amount <= 0) {
    return { slots: args.slots, addedAmount: 0 }
  }

  const slots = args.slots.map((slot) => (slot ? { ...slot } : null))
  let remaining = args.amount

  if (args.stackRules.stackable) {
    const maxStack = args.stackRules.maxStack

    for (const slot of slots) {
      if (remaining <= 0) {
        break
      }

      if (slot === null || slot.itemId !== args.itemId || slot.amount >= maxStack) {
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
      slots[emptyIndex] = { itemId: args.itemId, amount: moved }
      remaining -= moved
    }
  } else {
    while (remaining > 0) {
      const emptyIndex = slots.findIndex((slot) => slot === null)
      if (emptyIndex === -1) {
        break
      }

      slots[emptyIndex] = { itemId: args.itemId, amount: 1 }
      remaining -= 1
    }
  }

  return {
    slots,
    addedAmount: args.amount - remaining,
  }
}
