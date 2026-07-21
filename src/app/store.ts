import { configureStore, createSlice } from '@reduxjs/toolkit'
import mapReducer from '@/features/map/mapSlice'
import tasksReducer from '@/features/tasks/tasksSlice'

const appSlice = createSlice({
  name: 'app',
  initialState: {},
  reducers: {},
})

export const store = configureStore({
  reducer: {
    app: appSlice.reducer,
    map: mapReducer,
    tasks: tasksReducer,
  },
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
