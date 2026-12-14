import { characterMapLocationToWorld } from '@/lib/map/characterMapWorldPosition'
import type { CharacterMapLocation } from '@/types/character/characterMapLocation'

export type WorldPolylinePoint = {
  row: number
  col: number
}

/** Continuous polyline: start → halfway to next tile → then each tile center to the end. */
export function buildContinuousTravelPolylineWorld(
  remainingPath: CharacterMapLocation[],
  partsById: Record<string, { row: number; col: number }>,
  tileGridSize: number,
): WorldPolylinePoint[] {
  if (remainingPath.length < 2) {
    return []
  }

  const world = remainingPath.map((location) =>
    characterMapLocationToWorld(location, partsById, tileGridSize),
  )

  const points: WorldPolylinePoint[] = [{ row: world[0].row, col: world[0].col }]
  points.push({
    row: (world[0].row + world[1].row) / 2,
    col: (world[0].col + world[1].col) / 2,
  })

  for (let index = 1; index < world.length; index += 1) {
    points.push({ row: world[index].row, col: world[index].col })
  }

  return points
}