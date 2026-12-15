import type { TaskItem } from '@/types/tasks/taskItem'

export function findFirstUnfinishedCombatTaskIndex(
  items: TaskItem[],
  nowMs: number,
): number {
  for (let index = 0; index < items.length; index += 1) {
    const task = items[index]
    if (
      (task.kind === 'battle' || task.kind === 'dungeon' || task.kind === 'boss') &&
      nowMs < task.endsAt
    ) {
      return index
    }
  }

  return -1
}