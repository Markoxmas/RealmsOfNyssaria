import { defaultItemsById } from '@/config/default/loaders/items'
import { getItemMaxStack } from '@/lib/inventory/getItemMaxStack'
import type { BattleItemDrop } from '@/types/tasks/battleItemDrop'

export type LootDisplayEntry = {
  key: string
  itemId: string
  name: string
  icon: string
  amount: number
}

/**
 * Expands battle item drops for loot UI.
 * Unstackable items (maxStack 1) become one entry per unit; stackable items stay aggregated.
 */
export function expandLootItemsForDisplay(items: BattleItemDrop[]): LootDisplayEntry[] {
  const entries: LootDisplayEntry[] = []

  for (const drop of items) {
    if (drop.amount <= 0) {
      continue
    }

    const item = defaultItemsById[drop.itemId]
    const name = item?.name ?? drop.itemId
    const icon = item?.icon ?? drop.itemId
    const maxStack = item ? getItemMaxStack(item) : 1

    if (maxStack <= 1) {
      for (let index = 0; index < drop.amount; index += 1) {
        entries.push({
          key: `${drop.itemId}-${index}`,
          itemId: drop.itemId,
          name,
          icon,
          amount: 1,
        })
      }
      continue
    }

    entries.push({
      key: drop.itemId,
      itemId: drop.itemId,
      name,
      icon,
      amount: drop.amount,
    })
  }

  return entries
}
