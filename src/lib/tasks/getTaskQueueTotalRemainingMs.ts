import { isTaskComplete } from '@/lib/tasks/isTaskComplete'
import type { BattleTask } from '@/types/tasks/battleTask'
import type { BossTask } from '@/types/tasks/bossTask'
import type { CombatTaskTimeEstimate } from '@/types/tasks/combatTaskTimeEstimate'
import type { DungeonTask } from '@/types/tasks/dungeonTask'
import type { TaskItem } from '@/types/tasks/taskItem'

type CombatQueueTask = (BattleTask | BossTask | DungeonTask) & CombatTaskTimeEstimate

function isCombatQueueTask(task: TaskItem): task is CombatQueueTask {
  return task.kind === 'battle' || task.kind === 'boss' || task.kind === 'dungeon'
}

function getCombatSegmentRemainingMs(task: CombatQueueTask, atMs: number): number {
  const estimateTotalMs = task.estimateTotalMs
  if (estimateTotalMs !== undefined && estimateTotalMs > 0) {
    const estimateStartedAt = task.estimateStartedAt ?? task.startedAt
    const elapsedMs = atMs > estimateStartedAt ? atMs - estimateStartedAt : 0
    return Math.max(0, estimateTotalMs - elapsedMs)
  }

  return Math.max(0, task.endsAt - atMs)
}

export type TaskQueueTotalRemaining = {
  totalRemainingMs: number
  /** True when any unfinished task is combat (shows `Est.` prefix). */
  usesEstimateLabel: boolean
}

/** Sequential remaining time for the full queue from `nowMs`. */
export function getTaskQueueTotalRemainingMs(
  items: TaskItem[],
  nowMs: number,
): TaskQueueTotalRemaining {
  let totalRemainingMs = 0
  let cursorMs = nowMs
  let usesEstimateLabel = false

  for (const task of items) {
    if (isTaskComplete(task, cursorMs)) {
      continue
    }

    if (isCombatQueueTask(task)) {
      usesEstimateLabel = true
    }

    if (cursorMs < task.startedAt) {
      totalRemainingMs += task.startedAt - cursorMs
      cursorMs = task.startedAt
    }

    const segmentMs = isCombatQueueTask(task)
      ? getCombatSegmentRemainingMs(task, cursorMs)
      : Math.max(0, task.endsAt - cursorMs)

    totalRemainingMs += segmentMs
    cursorMs += segmentMs
  }

  return { totalRemainingMs, usesEstimateLabel }
}