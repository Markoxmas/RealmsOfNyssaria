import type { AppThunk } from '@/app/store'
import { getBattleCombatProfileFingerprint } from '@/lib/battle/getBattleCombatProfileFingerprint'
import { findFirstUnfinishedCombatTaskIndex } from '@/lib/tasks/findFirstUnfinishedCombatTaskIndex'
import { reconcileCombatTasksAfterCharacterChange } from '@/lib/tasks/reconcileCombatTasksAfterCharacterChange'
import { combatTasksReconciled } from '@/features/tasks/combatTasksReconciled'

/** Re-simulates unfinished combat tasks when battle-relevant character stats change. */
export function reconcileCombatTasks(nowMs: number): AppThunk {
  return (dispatch, getState) => {
    const { character } = getState().character
    const { items, combatProfileFingerprint } = getState().tasks
    const fingerprint = getBattleCombatProfileFingerprint(character)

    if (fingerprint === combatProfileFingerprint) {
      return
    }

    if (findFirstUnfinishedCombatTaskIndex(items, nowMs) < 0) {
      dispatch(combatTasksReconciled({ items, combatProfileFingerprint: fingerprint }))
      return
    }

    const nextItems = reconcileCombatTasksAfterCharacterChange({
      items,
      character,
      nowMs,
    })

    dispatch(
      combatTasksReconciled({
        items: nextItems,
        combatProfileFingerprint: fingerprint,
      }),
    )
  }
}