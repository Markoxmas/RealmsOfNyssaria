import { createSlice, type PayloadAction } from '@reduxjs/toolkit'
import { nextTileRotate } from '@/dev/lib/mapBuilder/nextTileRotate'
import type { MapTilePlacement } from '@/types/map/mapTilePlacement'

type MapBuilderState = {
  tiles: MapTilePlacement[]
}

const initialState: MapBuilderState = {
  tiles: [],
}

const mapBuilderSlice = createSlice({
  name: 'mapBuilder',
  initialState,
  reducers: {
    tilePlaced(
      state,
      action: PayloadAction<{ asset: string; row: number; col: number }>,
    ) {
      const { asset, row, col } = action.payload
      const existingIndex = state.tiles.findIndex(
        (tile) => tile.row === row && tile.col === col,
      )

      if (existingIndex >= 0) {
        state.tiles[existingIndex] = {
          ...state.tiles[existingIndex],
          asset,
        }
        return
      }

      state.tiles.push({ asset, row, col })
    },
    tileMoved(
      state,
      action: PayloadAction<{
        fromRow: number
        fromCol: number
        toRow: number
        toCol: number
      }>,
    ) {
      const { fromRow, fromCol, toRow, toCol } = action.payload

      if (fromRow === toRow && fromCol === toCol) {
        return
      }

      const fromIndex = state.tiles.findIndex(
        (tile) => tile.row === fromRow && tile.col === fromCol,
      )

      if (fromIndex < 0) {
        return
      }

      const toIndex = state.tiles.findIndex(
        (tile) => tile.row === toRow && tile.col === toCol,
      )

      if (toIndex >= 0) {
        state.tiles[fromIndex].row = toRow
        state.tiles[fromIndex].col = toCol
        state.tiles[toIndex].row = fromRow
        state.tiles[toIndex].col = fromCol
        return
      }

      state.tiles[fromIndex].row = toRow
      state.tiles[fromIndex].col = toCol
    },
    tileRemoved(state, action: PayloadAction<{ row: number; col: number }>) {
      const { row, col } = action.payload
      state.tiles = state.tiles.filter((tile) => tile.row !== row || tile.col !== col)
    },
    tileRotated(state, action: PayloadAction<{ row: number; col: number }>) {
      const tile = state.tiles.find(
        (entry) => entry.row === action.payload.row && entry.col === action.payload.col,
      )

      if (!tile) {
        return
      }

      const nextRotate = nextTileRotate(tile.rotate)

      if (nextRotate === undefined) {
        delete tile.rotate
      } else {
        tile.rotate = nextRotate
      }
    },
    tilePlaceUpdated(
      state,
      action: PayloadAction<{ row: number; col: number; place: string }>,
    ) {
      const tile = state.tiles.find(
        (entry) => entry.row === action.payload.row && entry.col === action.payload.col,
      )

      if (!tile) {
        return
      }

      // Keep trailing spaces while typing; trim only when exporting YAML.
      if (action.payload.place.trim().length === 0) {
        delete tile.place
      } else {
        tile.place = action.payload.place
      }
    },
    tilesCleared(state) {
      state.tiles = []
    },
  },
})

export const {
  tilePlaced,
  tileMoved,
  tileRemoved,
  tileRotated,
  tilePlaceUpdated,
  tilesCleared,
} = mapBuilderSlice.actions

export const selectMapBuilderTiles = (state: { mapBuilder: MapBuilderState }) =>
  state.mapBuilder.tiles

export default mapBuilderSlice.reducer
