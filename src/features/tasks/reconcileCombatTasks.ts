import type { AppThunk } from '@/app/appThunk'
import { getBattleCombatProfileFingerprint } from '@/lib/battle/getBattleCombatProfileFingerprint'
import { findFirstUnfinishedCombatTaskIndex } from '@/lib/tasks/findFirstUnfinishedCombatTaskIndex'
import { reconcileCombatTasksAfterCharacterChange } from '@/lib/tasks/reconcileCombatTasksAfterCharacterChange'
import { combatTasksReconciled } from '@/features/tasks/combatTasksReconciled'
import { countItemInSlots } from '@/lib/inventory/countItemInSlots'
import type { BattleTask } from '@/types/tasks/battleTask'

export type ReconcileCombatTasksOptions = {
  nowMs: number
  /**
   * When true, RNG timeline is updated but deterministic Est. is left unchanged
   * (initial Est. already includes EXP level-ups in the kill chain).
   */
  skipCombatEstimateRefresh?: boolean
  /** When false, refresh Est. without resetting elapsed (only if refresh runs). */
  resetCombatEstimateEpoch?: boolean
}

/** Re-simulates unfinished combat tasks when battle-relevant character stats change. */
export function reconcileCombatTasks(options: ReconcileCombatTasksOptions): AppThunk {
  return (dispatch, getState) => {
    const nowMs = options.nowMs
    const skipCombatEstimateRefresh = options.skipCombatEstimateRefresh === true
    const resetCombatEstimateEpoch = options.resetCombatEstimateEpoch !== false
    const { character } = getState().character
    const skillLoadout = getState().skills.loadout
    const consumableLoadout = getState().skills.consumableLoadout
    const { autoUseHpThresholdPercent, autoUseResourceThresholdPercent } = getState().settings
    const { items, combatProfileFingerprint } = getState().tasks
    const fingerprint = getBattleCombatProfileFingerprint(character, skillLoadout, {
      consumableLoadout,
      autoUseHpThresholdPercent,
      autoUseResourceThresholdPercent,
    })

    if (fingerprint === combatProfileFingerprint) {
      return
    }

    // First sync after load/queue: fingerprint was never stored — do not re-roll combat or reset Est.
    if (combatProfileFingerprint === '') {
      dispatch(combatTasksReconciled({ items, combatProfileFingerprint: fingerprint }))
      return
    }

    if (findFirstUnfinishedCombatTaskIndex(items, nowMs) < 0) {
      dispatch(combatTasksReconciled({ items, combatProfileFingerprint: fingerprint }))
      return
    }

    const slots = getState().inventory.slots

    function getCollectCollectedAmount(task: BattleTask): number | undefined {
      const goal = task.collectGoal
      if (!goal) {
        return undefined
      }

      return Math.min(
        goal.amount,
        Math.max(0, countItemInSlots(slots, goal.itemId) - goal.inventoryBaseline),
      )
    }

    const nextItems = reconcileCombatTasksAfterCharacterChange({
      items,
      character,
      skillLoadout,
      consumableLoadout,
      autoUseHpThresholdPercent,
      autoUseResourceThresholdPercent,
      inventorySlots: slots,
      nowMs,
      getCollectCollectedAmount,
      skipCombatEstimateRefresh,
      resetCombatEstimateEpoch,
    })

    dispatch(
      combatTasksReconciled({
        items: nextItems,
        combatProfileFingerprint: fingerprint,
      }),
    )
  }
}