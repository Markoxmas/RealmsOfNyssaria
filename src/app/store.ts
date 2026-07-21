import { configureStore, createSlice } from '@reduxjs/toolkit'
import { persistEnabled } from '@/app/persistEnabled'
import characterReducer from '@/features/character/characterSlice'
import mapReducer from '@/features/map/mapSlice'
import tasksReducer from '@/features/tasks/tasksSlice'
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
        battleSimulations: [],
      },
    }
  : undefined

export const store = configureStore({
  reducer: {
    app: appSlice.reducer,
    character: characterReducer,
    map: mapReducer,
    tasks: tasksReducer,
  },
  preloadedState,
  middleware: (getDefaultMiddleware) => {
    if (!persistEnabled) {
      return getDefaultMiddleware()
    }

    return getDefaultMiddleware().concat(createPersistMiddleware())
  },
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
