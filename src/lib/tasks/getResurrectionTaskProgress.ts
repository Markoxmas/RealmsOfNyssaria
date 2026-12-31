import type { ResurrectionTask } from '@/types/tasks/resurrectionTask'
import type { ResurrectionTaskProgress } from '@/types/tasks/resurrectionTaskProgress'

export function getResurrectionTaskProgress(
  task: ResurrectionTask,
  nowMs: number,
): ResurrectionTaskProgress {
  const durationMs = Math.max(0, task.endsAt - task.startedAt)

  if (nowMs <= task.startedAt) {
    return {
      fraction: 0,
      remainingMs: durationMs,
      isComplete: false,
    }
  }

  if (nowMs >= task.endsAt) {
    return {
      fraction: 1,
      remainingMs: 0,
      isComplete: true,
    }
  }

  const elapsedMs = nowMs - task.startedAt
  return {
    fraction: durationMs > 0 ? elapsedMs / durationMs : 1,
    remainingMs: task.endsAt - nowMs,
    isComplete: false,
  }
}