import { defaultItemsById } from '@/config/default/loaders/items'
import { addItemsToSlots } from '@/lib/inventory/addItemsToSlots'
import { getItemMaxStack } from '@/lib/inventory/getItemMaxStack'
import { inventorySlotCount } from '@/lib/inventory/inventorySlotCount'
import type { InventorySlot } from '@/types/inventory/inventorySlot'

export type InventoryStateShape = {
  slots: InventorySlot[]
  gold: number
}

export function createEmptyInventoryState(): InventoryStateShape {
  return {
    slots: Array.from({ length: inventorySlotCount }, () => null),
    gold: 0,
  }
}

/** Places one unit of every default config item (alphabetical by display name). */
export function createStarterInventoryState(): InventoryStateShape {
  let slots = createEmptyInventoryState().slots
  const itemIds = Object.keys(defaultItemsById).sort((leftId, rightId) =>
    defaultItemsById[leftId].name.localeCompare(defaultItemsById[rightId].name),
  )

  for (const itemId of itemIds) {
    const item = defaultItemsById[itemId]
    const result = addItemsToSlots({
      slots,
      itemId,
      amount: 1,
      maxStack: getItemMaxStack(item),
    })
    slots = result.slots
  }

  return { slots, gold: 0 }
}