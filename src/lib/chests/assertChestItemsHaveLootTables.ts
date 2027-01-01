import type { ChestDefinition } from '@/types/chests/chestDefinition'
import type { Item } from '@/types/items/item'

export function assertChestItemsHaveLootTables(
  itemsById: Readonly<Record<string, Item>>,
  chestsByItemId: Readonly<Record<string, ChestDefinition>>,
): void {
  for (const item of Object.values(itemsById)) {
    if (item.type !== 'chest') {
      continue
    }

    if (!chestsByItemId[item.id]) {
      throw new Error(`Chest item "${item.id}" is missing a loot table in chests.yaml.`)
    }
  }
}