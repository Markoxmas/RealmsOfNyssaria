import type { MapGrid } from '@/types/mapGrid'
import type { MapPart } from '@/types/mapPart'

export function getMapPartAt(grid: MapGrid, row: number, col: number): MapPart | null {
  return grid[row]?.[col] ?? null
}
