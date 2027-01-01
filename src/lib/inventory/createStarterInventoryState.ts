import { starterFusionTestEnabled } from '@/app/starterFusionTestEnabled'
import { defaultItemsById } from '@/config/default/loaders/items'
import { addItemsToSlots } from '@/lib/inventory/addItemsToSlots'
import { getItemMaxStack } from '@/lib/inventory/getItemMaxStack'
import { instantiateItemFromTemplate } from '@/lib/items/instantiateItemFromTemplate'
import { inventorySlotCount } from '@/lib/inventory/inventorySlotCount'
import type { InventorySlot } from '@/types/inventory/inventorySlot'
import type { Item } from '@/types/items/item'

const starterConsumableAmount = 100
const starterChestAmount = 5

function starterAmountForItem(item: Item): number {
  if (item.type === 'consumable') {
    return starterConsumableAmount
  }
  if (item.type === 'chest') {
    return starterChestAmount
  }
  return 1
}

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
    const item = instantiateItemFromTemplate(itemId, defaultItemsById)
    if (!item) {
      continue
    }

    const result = addItemsToSlots({
      slots,
      item,
      amount: starterAmountForItem(item),
      maxStack: getItemMaxStack(item),
    })
    slots = result.slots
  }

  if (starterFusionTestEnabled) {
    const crystalBlade = instantiateItemFromTemplate('crystal-blade', defaultItemsById)
    if (crystalBlade) {
      const extra = addItemsToSlots({
        slots,
        item: crystalBlade,
        amount: 4,
        maxStack: getItemMaxStack(crystalBlade),
      })
      slots = extra.slots
    }
  }

  return { slots, gold: 10_000 }
}