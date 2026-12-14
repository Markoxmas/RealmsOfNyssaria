import { mergeBattleItemDrops } from '@/lib/tasks/mergeBattleItemDrops'
import type { BattleItemDrop } from '@/types/tasks/battleItemDrop'
import type { TaskCompletionRewards } from '@/types/tasks/taskCompletionRewards'
import type { TaskProfessionExpReward } from '@/types/tasks/taskProfessionExpReward'

function mergeProfessionExpRewards(
  rewards: TaskProfessionExpReward[],
): TaskProfessionExpReward[] {
  const merged = new Map<string, TaskProfessionExpReward>()

  for (const entry of rewards) {
    if (entry.amount <= 0) {
      continue
    }

    const existing = merged.get(entry.professionId)
    if (existing) {
      existing.amount += entry.amount
      continue
    }

    merged.set(entry.professionId, { ...entry })
  }

  return [...merged.values()]
}

/** Combines reward summaries from multiple completed tasks for a single modal. */
export function mergeTaskCompletionRewards(
  summaries: TaskCompletionRewards[],
): TaskCompletionRewards {
  let gold = 0
  const items: BattleItemDrop[] = []
  const professionExp: TaskProfessionExpReward[] = []

  for (const summary of summaries) {
    gold += summary.gold
    items.push(...summary.items)
    professionExp.push(...summary.professionExp)
  }

  return {
    sourceLabel: '',
    gold,
    items: mergeBattleItemDrops(items),
    professionExp: mergeProfessionExpRewards(professionExp),
  }
}