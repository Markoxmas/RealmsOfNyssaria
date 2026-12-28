import { findFirstUnfinishedCombatTaskIndex } from '@/lib/tasks/findFirstUnfinishedCombatTaskIndex'
import { rescheduleQueueFromIndex } from '@/lib/tasks/rescheduleQueueFromIndex'
import type { BattleTask } from '@/types/tasks/battleTask'
import type { Character } from '@/types/character/character'
import type { InventorySlot } from '@/types/inventory/inventorySlot'
import type { ConsumableLoadout } from '@/types/skills/consumableLoadout'
import type { SkillLoadout } from '@/types/skills/skillLoadout'
import type { TaskItem } from '@/types/tasks/taskItem'

type ReconcileCombatTasksArgs = {
  items: TaskItem[]
  character: Character
  skillLoadout: SkillLoadout
  consumableLoadout: ConsumableLoadout
  autoUseHpThresholdPercent: number
  autoUseResourceThresholdPercent: number
  inventorySlots: InventorySlot[]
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
  consumableLoadout,
  autoUseHpThresholdPercent,
  autoUseResourceThresholdPercent,
  inventorySlots,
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
    consumableLoadout,
    autoUseHpThresholdPercent,
    autoUseResourceThresholdPercent,
    inventorySlots,
    nowMs,
    nextRandom,
    getCollectCollectedAmount,
    skipCombatEstimateRefresh,
    resetCombatEstimateEpoch,
  })

  return nextItems
}