import type { BattleTaskProgress } from '@/types/tasks/battleTaskProgress'
import type { BattleTask } from '@/types/tasks/battleTask'
import type { BossTask } from '@/types/tasks/bossTask'

export function getBattleTaskProgress(
  task: BattleTask | BossTask,
  nowMs: number,
): BattleTaskProgress {
  if (nowMs <= task.startedAt) {
    return {
      defeated: 0,
      amount: task.amount,
      fraction: 0,
      remainingMs: task.endsAt - task.startedAt,
      isComplete: false,
    }
  }

  if (nowMs >= task.endsAt) {
    const defeated =
      task.outcome === 'characterWon'
        ? task.amount
        : countDefeatedMonsters(task.events, task.endsAt)

    return {
      defeated,
      amount: task.amount,
      fraction: task.amount > 0 ? defeated / task.amount : 1,
      remainingMs: 0,
      isComplete: true,
    }
  }

  const defeated = countDefeatedMonsters(task.events, nowMs)

  return {
    defeated,
    amount: task.amount,
    fraction: task.amount > 0 ? defeated / task.amount : 0,
    remainingMs: task.endsAt - nowMs,
    isComplete: false,
  }
}

function countDefeatedMonsters(
  events: BattleTask['events'] | BossTask['events'],
  nowMs: number,
): number {
  const defeated = new Set<number>()

  for (const event of events) {
    if (event.at > nowMs) {
      break
    }

    if (event.monsterHp <= 0) {
      defeated.add(event.battleIndex)
    }
  }

  return defeated.size
}
