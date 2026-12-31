import { createListenerMiddleware, isAnyOf } from '@reduxjs/toolkit'
import type { AppDispatch } from '@/app/appThunk'
import type { RootState } from '@/app/rootReducer'
import { syncAchievementSnapshotFromState } from '@/features/achievements/syncAchievementSnapshotFromState'
import { mountUnlocked } from '@/features/mounts/mountsSlice'
import { petUnlocked } from '@/features/pets/petsSlice'
import { questCompleted } from '@/features/quests/questCompleted'
import { craftUnitsCompleted } from '@/features/tasks/craftUnitsCompleted'
import { gatherUnitsCompleted } from '@/features/tasks/gatherUnitsCompleted'

export const achievementProgressListener = createListenerMiddleware<RootState, AppDispatch>()

achievementProgressListener.startListening({
  matcher: isAnyOf(
    questCompleted,
    gatherUnitsCompleted,
    craftUnitsCompleted,
    petUnlocked,
    mountUnlocked,
  ),
  effect: (_action, listenerApi) => {
    listenerApi.dispatch(syncAchievementSnapshotFromState())
  },
})