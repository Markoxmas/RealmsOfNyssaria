import { createListenerMiddleware, isAnyOf } from '@reduxjs/toolkit'
import type { AppDispatch } from '@/app/appThunk'
import type { RootState } from '@/app/rootReducer'
import { equipmentEquipped } from '@/features/character/equipmentEquipped'
import { equipmentUnequipped } from '@/features/character/equipmentUnequipped'
import { recalculateCharacterCombatStatsFromStore } from '@/features/character/recalculateCharacterCombatStatsFromStore'
import { equipmentEnchanted } from '@/features/inventory/equipmentEnchanted'
import { equipmentEnchantmentExtracted } from '@/features/inventory/equipmentEnchantmentExtracted'
import { equipmentGemExtracted } from '@/features/inventory/equipmentGemExtracted'
import { equipmentGemInserted } from '@/features/inventory/equipmentGemInserted'
import { questCompleted } from '@/features/quests/questCompleted'
import { autoUseThresholdsSaved } from '@/features/settings/settingsSlice'
import {
  consumableLoadoutSlotCleared,
  consumableLoadoutSlotEquipped,
  skillLoadoutCleared,
  skillLoadoutDropped,
  skillTreeNodeLearned,
} from '@/features/skills/skillsSlice'
import { petBuffAbilityToggled, petLoadoutDropped } from '@/features/pets/petsSlice'
import { battleKillsCompleted } from '@/features/tasks/battleKillsCompleted'
import { flushTaskProgressToNow } from '@/features/tasks/flushTaskProgressToNow'
import { reconcileCombatTasks } from '@/features/tasks/reconcileCombatTasks'

export const combatQueueListener = createListenerMiddleware<RootState, AppDispatch>()

combatQueueListener.startListening({
  matcher: isAnyOf(
    equipmentEquipped,
    equipmentUnequipped,
    equipmentGemInserted,
    equipmentGemExtracted,
    equipmentEnchanted,
    equipmentEnchantmentExtracted,
    questCompleted,
    battleKillsCompleted,
    skillLoadoutDropped,
    skillLoadoutCleared,
    skillTreeNodeLearned,
    consumableLoadoutSlotEquipped,
    consumableLoadoutSlotCleared,
    autoUseThresholdsSaved,
    petBuffAbilityToggled,
    petLoadoutDropped,
  ),
  effect: async (action, listenerApi) => {
    await listenerApi.delay(0)
    const nowMs = Date.now()
    const fromKillExp = battleKillsCompleted.match(action)

    listenerApi.dispatch(flushTaskProgressToNow(nowMs))
    listenerApi.dispatch(recalculateCharacterCombatStatsFromStore())

    listenerApi.dispatch(
      reconcileCombatTasks({
        nowMs,
        skipCombatEstimateRefresh: fromKillExp,
        resetCombatEstimateEpoch: !fromKillExp,
      }),
    )
  },
})