import { combineReducers, configureStore } from '@reduxjs/toolkit'
import type { AppDispatch, AppThunk, RootState } from '@/app/store'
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

const testRootReducer = combineReducers({
  character: characterReducer,
  inventory: inventoryReducer,
  mounts: mountsReducer,
  professions: professionsReducer,
  quests: questsReducer,
  settings: settingsReducer,
  skills: skillsReducer,
  tasks: tasksReducer,
})

type TestRootState = ReturnType<typeof testRootReducer>

export function createAppTestStore(preloadedState?: Partial<TestRootState>) {
  return configureStore({
    reducer: testRootReducer,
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
