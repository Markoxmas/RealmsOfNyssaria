import type { TravelTask } from '@/types/tasks/travelTask'

export function getTravelTaskProgress(task: TravelTask, nowMs: number) {
  const totalMs = Math.max(0, task.endsAt - task.startedAt)
  const elapsedMs = Math.max(0, Math.min(totalMs, nowMs - task.startedAt))
  const progress = totalMs > 0 ? elapsedMs / totalMs : 1
  const isComplete = nowMs >= task.endsAt

  return {
    elapsedMs,
    totalMs,
    progress,
    isComplete,
  }
}