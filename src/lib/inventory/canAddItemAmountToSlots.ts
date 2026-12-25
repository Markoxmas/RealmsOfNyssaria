import { addItemsToSlots } from '@/lib/inventory/addItemsToSlots'
import { getItemMaxStack } from '@/lib/inventory/getItemMaxStack'
import type { InventorySlot } from '@/types/inventory/inventorySlot'
import type { Item } from '@/types/items/item'

/** True when the full `amount` of `item` can be placed into the given slots. */
export function canAddItemAmountToSlots(args: {
  slots: InventorySlot[]
  item: Item
  amount: number
}): boolean {
  if (args.amount <= 0) {
    return false
  }

  const result = addItemsToSlots({
    slots: args.slots,
    item: args.item,
    amount: args.amount,
    maxStack: getItemMaxStack(args.item),
  })

  return result.addedAmount === args.amount
}
