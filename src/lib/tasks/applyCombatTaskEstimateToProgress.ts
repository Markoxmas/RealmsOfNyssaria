import type { BattleTaskProgress } from '@/types/tasks/battleTaskProgress'
import type { CombatTaskTimeEstimate } from '@/types/tasks/combatTaskTimeEstimate'

type TaskWithEstimateTiming = CombatTaskTimeEstimate & {
  startedAt: number
  endsAt: number
}

export function applyCombatTaskEstimateToProgress(
  progress: BattleTaskProgress,
  task: TaskWithEstimateTiming,
  nowMs: number,
): BattleTaskProgress {
  const estimateTotalMs = task.estimateTotalMs
  if (estimateTotalMs === undefined || estimateTotalMs <= 0) {
    return progress
  }

  const estimateStartedAt = task.estimateStartedAt ?? task.startedAt
  const clockMs = progress.isComplete ? task.endsAt : nowMs
  const elapsedMs =
    clockMs <= estimateStartedAt ? 0 : Math.max(0, clockMs - estimateStartedAt)
  const timeFraction =
    estimateTotalMs > 0 ? Math.min(1, elapsedMs / estimateTotalMs) : 0

  return {
    ...progress,
    estimatedTotalMs: estimateTotalMs,
    elapsedMs,
    timeFraction,
  }
}