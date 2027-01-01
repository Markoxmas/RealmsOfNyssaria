import { createListenerMiddleware, isAnyOf } from '@reduxjs/toolkit'
import type { AppDispatch } from '@/app/appThunk'
import type { RootState } from '@/app/rootReducer'
import { achievementItemsObtained } from '@/features/achievements/achievementItemsObtained'
import { chestOpened } from '@/features/inventory/chestOpened'
import { inventoryItemsAdded } from '@/features/inventory/inventorySlice'
import { shopSlotPurchased } from '@/features/shops/shopsSlice'
import { questCompleted } from '@/features/quests/questCompleted'
import { battleLootCollected } from '@/features/tasks/battleLootCollected'
import { battleKillsCompleted } from '@/features/tasks/battleKillsCompleted'
import { craftUnitsCompleted } from '@/features/tasks/craftUnitsCompleted'
import { deferredCombatLootGranted } from '@/features/tasks/deferredCombatLootGranted'
import { gatherUnitsCompleted } from '@/features/tasks/gatherUnitsCompleted'
import { getItemGainsFromInventoryAction } from '@/lib/achievements/getItemGainsFromInventoryAction'

export const achievementInventoryListener = createListenerMiddleware<RootState, AppDispatch>()

achievementInventoryListener.startListening({
  matcher: isAnyOf(
    inventoryItemsAdded,
    gatherUnitsCompleted,
    craftUnitsCompleted,
    battleKillsCompleted,
    battleLootCollected,
    deferredCombatLootGranted,
    questCompleted,
    shopSlotPurchased,
    chestOpened,
  ),
  effect: (action, listenerApi) => {
    const gains = getItemGainsFromInventoryAction(action).filter((gain) => gain.amount > 0)
    if (gains.length === 0) {
      return
    }

    listenerApi.dispatch(
      achievementItemsObtained({
        gains,
        obtainedAtMs: Date.now(),
      }),
    )
  },
})