import { configureStore, createSlice } from '@reduxjs/toolkit'
import { persistEnabled } from '@/app/persistEnabled'
import mapBuilderReducer from '@/dev/features/mapBuilder/mapBuilderSlice'
import bossesReducer from '@/features/bosses/bossesSlice'
import characterReducer from '@/features/character/characterSlice'
import inventoryReducer from '@/features/inventory/inventorySlice'
import mapReducer from '@/features/map/mapSlice'
import professionsReducer from '@/features/professions/professionsSlice'
import questsReducer from '@/features/quests/questsSlice'
import shopsReducer from '@/features/shops/shopsSlice'
import skillsReducer from '@/features/skills/skillsSlice'
import tasksReducer from '@/features/tasks/tasksSlice'
import upgradeReducer from '@/features/upgrade/upgradeSlice'
import { combatQueueListener } from '@/app/combatQueueListener'
import { createPersistMiddleware } from '@/lib/persist/createPersistMiddleware'
import { loadPersistedState } from '@/lib/persist/loadPersistedState'

const appSlice = createSlice({
  name: 'app',
  initialState: {},
  reducers: {},
})

const loadedState = persistEnabled ? loadPersistedState() : undefined
const preloadedState = loadedState
  ? {
      map: loadedState.map,
      tasks: {
        items: loadedState.tasks.items,
        combatProfileFingerprint: loadedState.tasks.combatProfileFingerprint ?? '',
      },
      quests: loadedState.quests,
      bosses: loadedState.bosses,
      shops: loadedState.shops,
      skills: loadedState.skills,
    }
  : undefined

export const store = configureStore({
  reducer: {
    app: appSlice.reducer,
    bosses: bossesReducer,
    character: characterReducer,
    inventory: inventoryReducer,
    map: mapReducer,
    mapBuilder: mapBuilderReducer,
    professions: professionsReducer,
    quests: questsReducer,
    shops: shopsReducer,
    skills: skillsReducer,
    tasks: tasksReducer,
    upgrade: upgradeReducer,
  },
  preloadedState,
  middleware: (getDefaultMiddleware) => {
    const middleware = getDefaultMiddleware().prepend(combatQueueListener.middleware)

    if (!persistEnabled) {
      return middleware
    }

    return middleware.concat(createPersistMiddleware())
  },
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
export type AppThunk<ReturnType = void> = (
  dispatch: AppDispatch,
  getState: () => RootState,
) => ReturnType
