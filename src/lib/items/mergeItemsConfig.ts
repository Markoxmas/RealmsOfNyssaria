import { assertUniqueItemIds } from '@/lib/items/assertUniqueItemIds'
import type { Item } from '@/types/items/item'
import type { ItemsConfig } from '@/types/items/itemsConfig'

/** Merges typed item lists into one config and ensures ids are unique across packs. */
export function mergeItemsConfig(itemLists: Item[][]): ItemsConfig {
  const items = itemLists.flat()
  assertUniqueItemIds(
    items.map((item) => item.id),
    'Merged',
  )
  return { items }
}
