import { createSlice, type PayloadAction } from '@reduxjs/toolkit'

type MapState = {
  row: number
  col: number
}

const initialState: MapState = {
  row: 0,
  col: 0,
}

const mapSlice = createSlice({
  name: 'map',
  initialState,
  reducers: {
    partEntered(state, action: PayloadAction<{ row: number; col: number }>) {
      state.row = action.payload.row
      state.col = action.payload.col
    },
  },
})

export const { partEntered } = mapSlice.actions

export const selectMapRow = (state: { map: MapState }) => state.map.row
export const selectMapCol = (state: { map: MapState }) => state.map.col

export default mapSlice.reducer
