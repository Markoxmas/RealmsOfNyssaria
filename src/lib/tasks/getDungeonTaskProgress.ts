import { getDungeonTotalFights } from '@/lib/dungeons/getDungeonTotalFights'
import type { BattleTaskProgress } from '@/types/tasks/battleTaskProgress'
import type { DungeonTask } from '@/types/tasks/dungeonTask'

export function getDungeonTaskProgress(
  task: DungeonTask,
  nowMs: number,
): BattleTaskProgress {
  const amount = getDungeonTotalFights(task)

  if (nowMs <= task.startedAt) {
    return {
      defeated: 0,
      amount,
      fraction: 0,
      remainingMs: task.endsAt - task.startedAt,
      isComplete: false,
    }
  }

  if (nowMs >= task.endsAt) {
    const defeated =
      task.outcome === 'characterWon'
        ? amount
        : countDefeatedMonsters(task.events, task.endsAt)

    return {
      defeated,
      amount,
      fraction: amount > 0 ? defeated / amount : 1,
      remainingMs: 0,
      isComplete: true,
    }
  }

  const defeated = countDefeatedMonsters(task.events, nowMs)

  return {
    defeated,
    amount,
    fraction: amount > 0 ? defeated / amount : 0,
    remainingMs: task.endsAt - nowMs,
    isComplete: false,
  }
}

function countDefeatedMonsters(events: DungeonTask['events'], nowMs: number): number {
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
