import type { MapConfig } from '@/types/map/mapConfig'
import type { MapGrid } from '@/types/map/mapGrid'

export function buildMapGrid(config: MapConfig): MapGrid {
  const grid: MapGrid = Array.from({ length: config.size }, () =>
    Array.from({ length: config.size }, () => null),
  )

  for (const part of config.parts) {
    if (
      part.row < 0 ||
      part.col < 0 ||
      part.row >= config.size ||
      part.col >= config.size
    ) {
      throw new Error(
        `Map part "${part.id}" is outside the ${config.size}x${config.size} grid.`,
      )
    }

    if (grid[part.row][part.col] !== null) {
      throw new Error(
        `Map grid cell (${part.row}, ${part.col}) is already occupied.`,
      )
    }

    grid[part.row][part.col] = part
  }

  return grid
}
