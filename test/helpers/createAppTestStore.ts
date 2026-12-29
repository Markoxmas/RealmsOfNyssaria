import { configureStore } from '@reduxjs/toolkit'
import type { AppDispatch, AppThunk, RootState } from '@/app/store'
import characterReducer from '@/features/character/characterSlice'
import inventoryReducer from '@/features/inventory/inventorySlice'
import mountsReducer from '@/features/mounts/mountsSlice'
import professionsReducer from '@/features/professions/professionsSlice'
import questsReducer from '@/features/quests/questsSlice'
import settingsReducer from '@/features/settings/settingsSlice'
import skillsReducer from '@/features/skills/skillsSlice'
import tasksReducer from '@/features/tasks/tasksSlice'
import { createEmptyInventoryState } from '@/lib/inventory/createStarterInventoryState'

export function createAppTestStore() {
  return configureStore({
    reducer: {
      character: characterReducer,
      inventory: inventoryReducer,
      mounts: mountsReducer,
      professions: professionsReducer,
      quests: questsReducer,
      settings: settingsReducer,
      skills: skillsReducer,
      tasks: tasksReducer,
    },
    preloadedState: {
      inventory: createEmptyInventoryState(),
    },
  })
}

export type AppTestStore = ReturnType<typeof createAppTestStore>

export function runAppThunkOnStore<ReturnType = void>(
  store: AppTestStore,
  thunk: AppThunk<ReturnType>,
): ReturnType {
  return thunk(store.dispatch as AppDispatch, store.getState as () => RootState)
}
