import { configureStore } from '@reduxjs/toolkit'
import type { AppDispatch, AppThunk, RootState } from '@/app/store'
import characterReducer from '@/features/character/characterSlice'
import inventoryReducer from '@/features/inventory/inventorySlice'
import { createEmptyInventoryState } from '@/lib/inventory/createStarterInventoryState'

export function createCharacterTestStore() {
  return configureStore({
    reducer: {
      character: characterReducer,
      inventory: inventoryReducer,
    },
    preloadedState: {
      inventory: createEmptyInventoryState(),
    },
  })
}

export type CharacterTestStore = ReturnType<typeof createCharacterTestStore>

export function runAppThunk(store: CharacterTestStore, thunk: AppThunk) {
  return thunk(store.dispatch as AppDispatch, store.getState as () => RootState)
}
