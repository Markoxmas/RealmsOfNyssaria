import { configureStore } from '@reduxjs/toolkit'
import type { AppDispatch, AppThunk, RootState } from '@/app/store'
import type { PreloadedState } from '@reduxjs/toolkit'
import characterReducer from '@/features/character/characterSlice'
import inventoryReducer from '@/features/inventory/inventorySlice'
import mountsReducer from '@/features/mounts/mountsSlice'
import professionsReducer from '@/features/professions/professionsSlice'
import questsReducer from '@/features/quests/questsSlice'
import settingsReducer from '@/features/settings/settingsSlice'
import skillsReducer from '@/features/skills/skillsSlice'
import tasksReducer from '@/features/tasks/tasksSlice'
import { createInitialCharacter } from '@/lib/character/createInitialCharacter'
import { createEmptyInventoryState } from '@/lib/inventory/createStarterInventoryState'

type TestRootState = {
  character: ReturnType<typeof characterReducer>
  inventory: ReturnType<typeof inventoryReducer>
  mounts: ReturnType<typeof mountsReducer>
  professions: ReturnType<typeof professionsReducer>
  quests: ReturnType<typeof questsReducer>
  settings: ReturnType<typeof settingsReducer>
  skills: ReturnType<typeof skillsReducer>
  tasks: ReturnType<typeof tasksReducer>
}

export function createAppTestStore(preloadedState?: PreloadedState<TestRootState>) {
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
      ...preloadedState,
    },
  })
}

export function createAppTestStoreWithoutSubclass() {
  return createAppTestStore({
    character: {
      character: {
        ...createInitialCharacter(),
        subclassId: null,
      },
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
