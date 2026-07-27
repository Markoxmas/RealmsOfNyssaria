import { aggregateBattleItemDrops } from '@/lib/battle/aggregateBattleItemDrops'
import { isQuestItemId } from '@/lib/items/isQuestItemId'
import type { BattleTask } from '@/types/tasks/battleTask'
import type { BattleItemDrop } from '@/types/tasks/battleItemDrop'
import type { BattleKillDrops } from '@/types/tasks/battleKillDrops'

/**
 * Items that should enter inventory as soon as kills complete:
 * quest-typed drops, plus the task collect-goal item when present.
 */
export function getRealtimeBattleItemDrops(args: {
  task: BattleTask
  fromKillIndex: number
  toKillIndex: number
}): BattleItemDrop[] {
  const killDrops: BattleKillDrops[] = (args.task.dropsByKill ?? []).slice(
    args.fromKillIndex,
    args.toKillIndex,
  )
  const aggregated = aggregateBattleItemDrops(killDrops)
  const collectItemId = args.task.collectGoal?.itemId

  return aggregated.filter(
    (drop) => isQuestItemId(drop.itemId) || drop.itemId === collectItemId,
  )
}
