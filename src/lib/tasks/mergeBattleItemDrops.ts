import type { BattleItemDrop } from '@/types/tasks/battleItemDrop'

/** Sums item stacks by id for loot summaries. */
export function mergeBattleItemDrops(drops: BattleItemDrop[]): BattleItemDrop[] {
  const amountsByItemId = new Map<string, number>()

  for (const drop of drops) {
    if (drop.amount <= 0) {
      continue
    }

    amountsByItemId.set(drop.itemId, (amountsByItemId.get(drop.itemId) ?? 0) + drop.amount)
  }

  return [...amountsByItemId.entries()].map(([itemId, amount]) => ({
    itemId,
    amount,
  }))
}