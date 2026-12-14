import {
  characterMapLocationToWorld,
  worldPositionToCharacterMapLocation,
} from '@/lib/map/characterMapWorldPosition'
import type { CharacterMapLocation } from '@/types/character/characterMapLocation'
import type { MapPart } from '@/types/map/mapPart'

/** Tile positions after each completed square, starting at `from` (index 0). */
export function buildManhattanTravelPath(
  from: CharacterMapLocation,
  to: CharacterMapLocation,
  mapParts: MapPart[],
  partsById: Record<string, { row: number; col: number }>,
  tileGridSize: number,
): CharacterMapLocation[] {
  const fromWorld = characterMapLocationToWorld(from, partsById, tileGridSize)
  const toWorld = characterMapLocationToWorld(to, partsById, tileGridSize)
  const path: CharacterMapLocation[] = [from]

  const current = { ...fromWorld }

  const colStep = Math.sign(toWorld.col - current.col)
  while (current.col !== toWorld.col) {
    current.col += colStep
    const location = worldPositionToCharacterMapLocation(current, mapParts, tileGridSize)
    if (location) {
      path.push(location)
    }
  }

  const rowStep = Math.sign(toWorld.row - current.row)
  while (current.row !== toWorld.row) {
    current.row += rowStep
    const location = worldPositionToCharacterMapLocation(current, mapParts, tileGridSize)
    if (location) {
      path.push(location)
    }
  }

  return path
}