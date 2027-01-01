import { configureStore } from '@reduxjs/toolkit'
import '@/config/default/loaders/chests'
import { persistEnabled } from '@/app/persistEnabled'
import { rootReducer } from '@/app/rootReducer'
import type { AppThunk } from '@/app/appThunk'
import type { RootState } from '@/app/rootReducer'
import { achievementInventoryListener } from '@/app/achievementInventoryListener'
import { achievementProgressListener } from '@/app/achievementProgressListener'
import { syncAchievementSnapshotFromState } from '@/features/achievements/syncAchievementSnapshotFromState'
import { combatQueueListener } from '@/app/combatQueueListener'
import { recalculateCharacterCombatStatsFromStore } from '@/features/character/recalculateCharacterCombatStatsFromStore'
import { createPersistMiddleware } from '@/lib/persist/createPersistMiddleware'
import { createInitialAchievementsSliceState } from '@/lib/achievements/createInitialAchievementsState'
import { createInitialReputationState } from '@/lib/reputation/createInitialReputationState'
import { loadPersistedState } from '@/lib/persist/loadPersistedState'

const loadedState = persistEnabled ? loadPersistedState() : undefined
const preloadedState = loadedState
  ? {
      map: loadedState.map,
      ...(loadedState.character ? { character: loadedState.character } : {}),
      ...(loadedState.inventory ? { inventory: loadedState.inventory } : {}),
      ...(loadedState.professions ? { professions: loadedState.professions } : {}),
      tasks: {
        items: loadedState.tasks.items,
        combatProfileFingerprint: loadedState.tasks.combatProfileFingerprint ?? '',
      },
      quests: loadedState.quests,
      bosses: loadedState.bosses,
      shops: loadedState.shops,
      skills: {
        loadout: loadedState.skills.loadout,
        consumableLoadout: loadedState.skills.consumableLoadout,
        skillTreeRanks: loadedState.skills.skillTreeRanks ?? {},
      },
      settings: loadedState.settings,
      ...(loadedState.mounts ? { mounts: loadedState.mounts } : {}),
      ...(loadedState.pets ? { pets: loadedState.pets } : {}),
      ...(loadedState.achievements
        ? {
            achievements: {
              ...createInitialAchievementsSliceState(),
              ...loadedState.achievements,
            },
          }
        : {}),
      ...(loadedState.reputation
        ? {
            reputation: {
              ...createInitialReputationState(),
              ...loadedState.reputation,
            },
          }
        : {}),
    }
  : undefined

export const store = configureStore({
  reducer: rootReducer,
  preloadedState,
  middleware: (getDefaultMiddleware) => {
    const middleware = getDefaultMiddleware()
      .prepend(combatQueueListener.middleware)
      .prepend(achievementProgressListener.middleware)
      .prepend(achievementInventoryListener.middleware)

    if (!persistEnabled) {
      return middleware
    }

    return middleware.concat(createPersistMiddleware())
  },
})

store.dispatch(recalculateCharacterCombatStatsFromStore())
store.dispatch(syncAchievementSnapshotFromState())

export type { AppThunk, RootState }
export type AppDispatch = typeof store.dispatch
