import {
  characterMapLocationToWorld,
  worldPositionToCharacterMapLocation,
} from '@/lib/map/characterMapWorldPosition'
import type { CharacterMapLocation } from '@/types/character/characterMapLocation'
import type { MapPart } from '@/types/map/mapPart'

const neighborOffsets = [
  { row: -1, col: 0 },
  { row: 1, col: 0 },
  { row: 0, col: -1 },
  { row: 0, col: 1 },
] as const

/** 4-directional neighbors on the world tile grid, including across map-part edges. */
export function getAdjacentCharacterMapLocations(
  location: CharacterMapLocation,
  mapParts: MapPart[],
  partsById: Record<string, { row: number; col: number }>,
  tileGridSize: number,
): CharacterMapLocation[] {
  const world = characterMapLocationToWorld(location, partsById, tileGridSize)
  const neighbors: CharacterMapLocation[] = []

  for (const offset of neighborOffsets) {
    const neighbor = worldPositionToCharacterMapLocation(
      { row: world.row + offset.row, col: world.col + offset.col },
      mapParts,
      tileGridSize,
    )
    if (neighbor) {
      neighbors.push(neighbor)
    }
  }

  return neighbors
}
