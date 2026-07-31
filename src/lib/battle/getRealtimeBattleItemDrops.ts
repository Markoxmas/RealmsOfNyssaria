import { aggregateBattleItemDrops } from '@/lib/battle/aggregateBattleItemDrops'
import { isQuestItemId } from '@/lib/items/isQuestItemId'
import type { BattleItemDrop } from '@/types/tasks/battleItemDrop'
import type { BattleKillDrops } from '@/types/tasks/battleKillDrops'

/**
 * Items that should enter inventory as soon as kills complete:
 * quest-typed drops, plus the task collect-goal item when present.
 */
export function getRealtimeBattleItemDrops(args: {
  dropsByKill: BattleKillDrops[]
  fromKillIndex: number
  toKillIndex: number
  collectItemId?: string
}): BattleItemDrop[] {
  const killDrops = args.dropsByKill.slice(args.fromKillIndex, args.toKillIndex)
  const aggregated = aggregateBattleItemDrops(killDrops)

  return aggregated.filter(
    (drop) => isQuestItemId(drop.itemId) || drop.itemId === args.collectItemId,
  )
}
