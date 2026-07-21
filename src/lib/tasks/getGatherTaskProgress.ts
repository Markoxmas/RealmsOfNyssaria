import type { GatherTask } from '@/types/tasks/gatherTask'
import type { GatherTaskProgress } from '@/types/tasks/gatherTaskProgress'

export function getGatherTaskProgress(task: GatherTask, nowMs: number): GatherTaskProgress {
  const totalMs = task.amount * task.durationMs

  if (nowMs <= task.startedAt) {
    return {
      unitsCompleted: 0,
      amount: task.amount,
      unitFraction: 0,
      overallFraction: 0,
      remainingMs: task.endsAt - task.startedAt,
      isComplete: false,
    }
  }

  if (nowMs >= task.endsAt) {
    return {
      unitsCompleted: task.amount,
      amount: task.amount,
      unitFraction: 1,
      overallFraction: 1,
      remainingMs: 0,
      isComplete: true,
    }
  }

  const elapsedMs = nowMs - task.startedAt

  return {
    unitsCompleted: Math.min(task.amount, Math.floor(elapsedMs / task.durationMs)),
    amount: task.amount,
    unitFraction: (elapsedMs % task.durationMs) / task.durationMs,
    overallFraction: elapsedMs / totalMs,
    remainingMs: task.endsAt - nowMs,
    isComplete: false,
  }
}
