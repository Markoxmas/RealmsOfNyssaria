import type { EquipmentInstanceCustomization } from '@/types/inventory/equipmentInstanceCustomization'
import type { InventorySlot } from '@/types/inventory/inventorySlot'

export type AddItemsToSlotsResult = {
  slots: InventorySlot[]
  /** How many units were actually placed (may be less than requested if inventory is full). */
  addedAmount: number
}

/**
 * Places `amount` of `itemId` into inventory slots.
 * Fills existing non-full stacks first, then empty slots.
 * With maxStack 1, each unit always takes its own slot.
 * Leftover units that do not fit are not placed.
 */
export function addItemsToSlots(args: {
  slots: InventorySlot[]
  itemId: string
  amount: number
  maxStack: number
  /** Applied to each new stack when maxStack is 1 (equipment). */
  equipmentCustomization?: EquipmentInstanceCustomization
}): AddItemsToSlotsResult {
  if (args.amount <= 0) {
    return { slots: args.slots, addedAmount: 0 }
  }

  const slots = args.slots.map((slot) => (slot ? { ...slot } : null))
  let remaining = args.amount
  const maxStack = args.maxStack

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
    slots[emptyIndex] = {
      itemId: args.itemId,
      amount: moved,
      equipmentCustomization:
        args.maxStack === 1 && args.equipmentCustomization !== undefined
          ? args.equipmentCustomization
          : undefined,
    }
    remaining -= moved
  }

  return {
    slots,
    addedAmount: args.amount - remaining,
  }
}
