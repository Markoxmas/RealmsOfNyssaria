import type { CharacterMapLocation } from '@/types/character/characterMapLocation'

type MapPartPosition = {
  row: number
  col: number
}

/** Manhattan distance in tile squares using world-wrapped part coordinates. */
export function getMapTravelDistanceSquares(
  from: CharacterMapLocation,
  to: CharacterMapLocation,
  partsById: Record<string, MapPartPosition>,
  tileGridSize: number,
): number {
  const fromPart = partsById[from.partId]
  const toPart = partsById[to.partId]
  if (!fromPart || !toPart) {
    return 0
  }

  const fromAbsRow = fromPart.row * tileGridSize + from.row
  const fromAbsCol = fromPart.col * tileGridSize + from.col
  const toAbsRow = toPart.row * tileGridSize + to.row
  const toAbsCol = toPart.col * tileGridSize + to.col

  return Math.abs(toAbsRow - fromAbsRow) + Math.abs(toAbsCol - fromAbsCol)
}