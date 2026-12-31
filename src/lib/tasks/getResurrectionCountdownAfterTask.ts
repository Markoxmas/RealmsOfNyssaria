import { getResurrectionTaskProgress } from '@/lib/tasks/getResurrectionTaskProgress'
import type { TaskItem } from '@/types/tasks/taskItem'

/** Remaining resurrection wait when `taskId` is the battle segment that ended in death. */
export function getResurrectionCountdownAfterTask(
  items: TaskItem[],
  taskId: string,
  nowMs: number,
): number | null {
  const index = items.findIndex((item) => item.id === taskId)
  if (index < 0) {
    return null
  }

  const next = items[index + 1]
  if (!next || next.kind !== 'resurrection') {
    return null
  }

  const progress = getResurrectionTaskProgress(next, nowMs)
  if (progress.isComplete) {
    return null
  }

  if (nowMs < next.startedAt) {
    return next.endsAt - nowMs
  }

  return progress.remainingMs
}