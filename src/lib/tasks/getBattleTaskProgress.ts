import { countDefeatedMonstersAt } from '@/lib/battle/countDefeatedMonstersAt'
import { applyCombatTaskEstimateToProgress } from '@/lib/tasks/applyCombatTaskEstimateToProgress'
import type { BattleTaskProgress } from '@/types/tasks/battleTaskProgress'
import type { BattleTask } from '@/types/tasks/battleTask'
import type { BossTask } from '@/types/tasks/bossTask'

export function getBattleTaskProgress(
  task: BattleTask | BossTask,
  nowMs: number,
): BattleTaskProgress {
  let progress: BattleTaskProgress

  if (nowMs <= task.startedAt) {
    progress = {
      defeated: 0,
      amount: task.amount,
      fraction: 0,
      remainingMs: task.endsAt - task.startedAt,
      isComplete: false,
    }
  } else if (nowMs >= task.endsAt) {
    const defeated =
      task.outcome === 'characterWon'
        ? task.amount
        : countDefeatedMonstersAt(task.events, task.endsAt)

    progress = {
      defeated,
      amount: task.amount,
      fraction: task.amount > 0 ? defeated / task.amount : 1,
      remainingMs: 0,
      isComplete: true,
    }
  } else {
    const defeated = countDefeatedMonstersAt(task.events, nowMs)

    progress = {
      defeated,
      amount: task.amount,
      fraction: task.amount > 0 ? defeated / task.amount : 0,
      remainingMs: task.endsAt - nowMs,
      isComplete: false,
    }
  }

  return applyCombatTaskEstimateToProgress(progress, task, nowMs)
}