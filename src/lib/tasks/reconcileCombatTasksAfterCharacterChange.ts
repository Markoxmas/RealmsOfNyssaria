import { findFirstUnfinishedCombatTaskIndex } from '@/lib/tasks/findFirstUnfinishedCombatTaskIndex'
import { rescheduleQueueFromIndex } from '@/lib/tasks/rescheduleQueueFromIndex'
import type { Character } from '@/types/character/character'
import type { TaskItem } from '@/types/tasks/taskItem'

type ReconcileCombatTasksArgs = {
  items: TaskItem[]
  character: Character
  nowMs: number
  nextRandom?: () => number
}

/**
 * Re-simulates unfinished combat tasks after battle-relevant character changes.
 * Returns a new task array; does not mutate the input.
 */
export function reconcileCombatTasksAfterCharacterChange({
  items,
  character,
  nowMs,
  nextRandom,
}: ReconcileCombatTasksArgs): TaskItem[] {
  const fromIndex = findFirstUnfinishedCombatTaskIndex(items, nowMs)
  if (fromIndex < 0) {
    return items
  }

  const nextItems = items.map((task) => structuredClone(task))

  rescheduleQueueFromIndex({
    items: nextItems,
    fromIndex,
    queueResumeAt: nowMs,
    character,
    nowMs,
    nextRandom,
  })

  return nextItems
}