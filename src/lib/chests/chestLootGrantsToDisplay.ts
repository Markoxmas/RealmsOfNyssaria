import { goldCurrency } from '@/config/default/loaders/currency'
import { defaultItemsById } from '@/config/default/loaders/items'
import type { ChestLootGrant } from '@/types/chests/chestLootGrant'
import type { Item } from '@/types/items/item'

export type ChestLootGrantDisplayEntry = {
  key: string
  name: string
  icon: string
  amount: number
  item?: Item
}

/** Merges rolled chest grants into rows for loot UI. */
export function chestLootGrantsToDisplay(
  grants: readonly ChestLootGrant[] | undefined,
): ChestLootGrantDisplayEntry[] {
  let goldTotal = 0
  const itemAmounts = new Map<string, number>()

  for (const grant of grants ?? []) {
    if (grant.kind === 'gold') {
      goldTotal += grant.amount
      continue
    }

    itemAmounts.set(grant.itemId, (itemAmounts.get(grant.itemId) ?? 0) + grant.amount)
  }

  const entries: ChestLootGrantDisplayEntry[] = []

  if (goldTotal > 0) {
    entries.push({
      key: 'gold',
      name: goldCurrency.name,
      icon: goldCurrency.icon,
      amount: goldTotal,
    })
  }

  for (const [itemId, amount] of [...itemAmounts.entries()].sort(([left], [right]) =>
    left.localeCompare(right),
  )) {
    const item = defaultItemsById[itemId]
    entries.push({
      key: itemId,
      name: item?.name ?? itemId,
      icon: item?.icon ?? 'loot-chest',
      amount,
      item,
    })
  }

  return entries
}