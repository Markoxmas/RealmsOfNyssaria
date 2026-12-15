import { countDefeatedMonstersAt } from '@/lib/battle/countDefeatedMonstersAt'
import { applyCombatTaskEstimateToProgress } from '@/lib/tasks/applyCombatTaskEstimateToProgress'
import { getDungeonTotalFights } from '@/lib/dungeons/getDungeonTotalFights'
import type { BattleTaskProgress } from '@/types/tasks/battleTaskProgress'
import type { DungeonTask } from '@/types/tasks/dungeonTask'

export function getDungeonTaskProgress(
  task: DungeonTask,
  nowMs: number,
): BattleTaskProgress {
  const amount = getDungeonTotalFights(task)
  let progress: BattleTaskProgress

  if (nowMs <= task.startedAt) {
    progress = {
      defeated: 0,
      amount,
      fraction: 0,
      remainingMs: task.endsAt - task.startedAt,
      isComplete: false,
    }
  } else if (nowMs >= task.endsAt) {
    const defeated =
      task.outcome === 'characterWon'
        ? amount
        : countDefeatedMonstersAt(task.events, task.endsAt)

    progress = {
      defeated,
      amount,
      fraction: amount > 0 ? defeated / amount : 1,
      remainingMs: 0,
      isComplete: true,
    }
  } else {
    const defeated = countDefeatedMonstersAt(task.events, nowMs)

    progress = {
      defeated,
      amount,
      fraction: amount > 0 ? defeated / amount : 0,
      remainingMs: task.endsAt - nowMs,
      isComplete: false,
    }
  }

  return applyCombatTaskEstimateToProgress(progress, task, nowMs)
}