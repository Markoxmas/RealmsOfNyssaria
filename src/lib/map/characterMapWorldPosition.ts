import type { CharacterMapLocation } from '@/types/character/characterMapLocation'
import type { MapPart } from '@/types/map/mapPart'

export type CharacterMapWorldPosition = {
  row: number
  col: number
}

type MapPartPosition = {
  row: number
  col: number
}

export function characterMapLocationToWorld(
  location: CharacterMapLocation,
  partsById: Record<string, MapPartPosition>,
  tileGridSize: number,
): CharacterMapWorldPosition {
  const part = partsById[location.partId]
  if (!part) {
    return { row: location.row, col: location.col }
  }

  return {
    row: part.row * tileGridSize + location.row,
    col: part.col * tileGridSize + location.col,
  }
}

export function worldPositionToCharacterMapLocation(
  world: CharacterMapWorldPosition,
  mapParts: MapPart[],
  tileGridSize: number,
): CharacterMapLocation | undefined {
  for (const part of mapParts) {
    const baseRow = part.row * tileGridSize
    const baseCol = part.col * tileGridSize

    if (
      world.row >= baseRow &&
      world.row < baseRow + tileGridSize &&
      world.col >= baseCol &&
      world.col < baseCol + tileGridSize
    ) {
      return {
        partId: part.id,
        row: world.row - baseRow,
        col: world.col - baseCol,
      }
    }
  }

  return undefined
}