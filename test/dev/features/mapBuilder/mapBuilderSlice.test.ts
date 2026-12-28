import { describe, expect, it } from 'vitest'
import mapBuilderReducer, {
  cellTerrainPainted,
  terrainToolToggled,
  tilesCleared,
  tilePlaced,
} from '@/dev/features/mapBuilder/mapBuilderSlice'

describe('mapBuilderSlice terrain', () => {
  it('toggles active terrain tool off when the same type is chosen again', () => {
    let state = mapBuilderReducer(undefined, terrainToolToggled('swamp'))
    expect(state.activeTerrainTool).toBe('swamp')

    state = mapBuilderReducer(state, terrainToolToggled('swamp'))
    expect(state.activeTerrainTool).toBeNull()
  })

  it('paints terrain per cell and clears terrains with the map', () => {
    let state = mapBuilderReducer(
      undefined,
      cellTerrainPainted({ row: 2, col: 3, terrainType: 'desert' }),
    )

    expect(state.terrainsByCellKey['2,3']).toBe('desert')

    state = mapBuilderReducer(state, tilePlaced({ asset: 'palm', row: 2, col: 3 }))
    expect(state.tiles).toHaveLength(1)

    state = mapBuilderReducer(state, tilesCleared())
    expect(state.terrainsByCellKey).toEqual({})
  })
})