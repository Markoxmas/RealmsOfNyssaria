import { findFirstUnfinishedCombatTaskIndex } from '@/lib/tasks/findFirstUnfinishedCombatTaskIndex'
import { rescheduleQueueFromIndex } from '@/lib/tasks/rescheduleQueueFromIndex'
import type { BattleTask } from '@/types/tasks/battleTask'
import type { Character } from '@/types/character/character'
import type { SkillLoadout } from '@/types/skills/skillLoadout'
import type { TaskItem } from '@/types/tasks/taskItem'

type ReconcileCombatTasksArgs = {
  items: TaskItem[]
  character: Character
  skillLoadout: SkillLoadout
  nowMs: number
  nextRandom?: () => number
  getCollectCollectedAmount?: (task: BattleTask) => number | undefined
  skipCombatEstimateRefresh?: boolean
  resetCombatEstimateEpoch?: boolean
}

/**
 * Re-simulates unfinished combat tasks after battle-relevant character changes.
 * Returns a new task array; does not mutate the input.
 */
export function reconcileCombatTasksAfterCharacterChange({
  items,
  character,
  skillLoadout,
  nowMs,
  nextRandom,
  getCollectCollectedAmount,
  skipCombatEstimateRefresh = false,
  resetCombatEstimateEpoch = true,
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
    skillLoadout,
    nowMs,
    nextRandom,
    getCollectCollectedAmount,
    skipCombatEstimateRefresh,
    resetCombatEstimateEpoch,
  })

  return nextItems
}