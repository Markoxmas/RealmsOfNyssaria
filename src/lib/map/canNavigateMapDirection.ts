import type { MapDirection } from '@/types/map/mapDirection'
import type { MapGrid } from '@/types/map/mapGrid'
import { getAdjacentMapCoords } from './getAdjacentMapCoords'

export function canNavigateMapDirection(
  grid: MapGrid,
  row: number,
  col: number,
  direction: MapDirection,
): boolean {
  const next = getAdjacentMapCoords(row, col, direction)
  const rowCount = grid.length
  const colCount = grid[0]?.length ?? 0

  if (next.row < 0 || next.col < 0 || next.row >= rowCount || next.col >= colCount) {
    return false
  }

  return grid[next.row][next.col] !== null
}
