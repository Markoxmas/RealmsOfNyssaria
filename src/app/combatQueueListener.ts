import { createListenerMiddleware, isAnyOf } from '@reduxjs/toolkit'
import { equipmentEquipped } from '@/features/character/equipmentEquipped'
import { equipmentUnequipped } from '@/features/character/equipmentUnequipped'
import { equipmentEnchanted } from '@/features/inventory/equipmentEnchanted'
import { equipmentEnchantmentExtracted } from '@/features/inventory/equipmentEnchantmentExtracted'
import { equipmentGemExtracted } from '@/features/inventory/equipmentGemExtracted'
import { equipmentGemInserted } from '@/features/inventory/equipmentGemInserted'
import { questCompleted } from '@/features/quests/questCompleted'
import { battleKillsCompleted } from '@/features/tasks/battleKillsCompleted'
import { flushTaskProgressToNow } from '@/features/tasks/flushTaskProgressToNow'
import { reconcileCombatTasks } from '@/features/tasks/reconcileCombatTasks'

export const combatQueueListener = createListenerMiddleware()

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
  ),
  effect: async (_action, listenerApi) => {
    await listenerApi.delay(0)
    const nowMs = Date.now()
    listenerApi.dispatch(flushTaskProgressToNow(nowMs))
    listenerApi.dispatch(reconcileCombatTasks(nowMs))
  },
})