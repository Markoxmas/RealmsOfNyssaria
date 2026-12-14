import { isTaskComplete } from '@/lib/tasks/isTaskComplete'
import type { TaskItem } from '@/types/tasks/taskItem'

/** True when the task has started and is not yet complete. */
export function isTaskInProgress(task: TaskItem, nowMs: number): boolean {
  return nowMs >= task.startedAt && !isTaskComplete(task, nowMs)
}