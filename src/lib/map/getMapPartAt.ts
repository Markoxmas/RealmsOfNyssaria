import type { MapGrid } from '@/types/map/mapGrid'
import type { MapPart } from '@/types/map/mapPart'

export function getMapPartAt(grid: MapGrid, row: number, col: number): MapPart | null {
  return grid[row]?.[col] ?? null
}
