import type { TaskItem } from '@/types/tasks/taskItem'

export function getTaskQueueEndsAt(items: TaskItem[]): number | undefined {
  if (items.length === 0) {
    return undefined
  }

  return items[items.length - 1].endsAt
}
