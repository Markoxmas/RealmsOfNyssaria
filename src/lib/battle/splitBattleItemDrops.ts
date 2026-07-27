import { isQuestItemId } from '@/lib/items/isQuestItemId'
import type { BattleItemDrop } from '@/types/tasks/battleItemDrop'

/** Splits battle item drops into quest (real-time) and deferred (loot modal) stacks. */
export function splitBattleItemDrops(items: BattleItemDrop[]): {
  questItems: BattleItemDrop[]
  deferredItems: BattleItemDrop[]
} {
  const questItems: BattleItemDrop[] = []
  const deferredItems: BattleItemDrop[] = []

  for (const drop of items) {
    if (isQuestItemId(drop.itemId)) {
      questItems.push(drop)
    } else {
      deferredItems.push(drop)
    }
  }

  return { questItems, deferredItems }
}
