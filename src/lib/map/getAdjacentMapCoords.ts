import type { MapDirection } from '@/types/map/mapDirection'

export function getAdjacentMapCoords(
  row: number,
  col: number,
  direction: MapDirection,
): { row: number; col: number } {
  switch (direction) {
    case 'up':
      return { row: row - 1, col }
    case 'down':
      return { row: row + 1, col }
    case 'left':
      return { row, col: col - 1 }
    case 'right':
      return { row, col: col + 1 }
  }
}
