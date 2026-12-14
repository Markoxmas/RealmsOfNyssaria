import type { TaskItem } from '@/types/tasks/taskItem'

/** Milliseconds freed on the queue timeline when this task is cancelled at `nowMs`. */
export function getTaskCancelTimeRemoved(task: TaskItem, nowMs: number): number {
  const durationMs = task.endsAt - task.startedAt

  if (durationMs <= 0) {
    return 0
  }

  if (nowMs >= task.endsAt) {
    return 0
  }

  if (nowMs <= task.startedAt) {
    return durationMs
  }

  return task.endsAt - nowMs
}