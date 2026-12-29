import { characterMapLocationToWorld } from '@/lib/map/characterMapWorldPosition'
import type { CharacterMapLocation } from '@/types/character/characterMapLocation'

export function getManhattanWorldDistance(
  from: CharacterMapLocation,
  to: CharacterMapLocation,
  partsById: Record<string, { row: number; col: number }>,
  tileGridSize: number,
): number {
  const fromWorld = characterMapLocationToWorld(from, partsById, tileGridSize)
  const toWorld = characterMapLocationToWorld(to, partsById, tileGridSize)
  return Math.abs(toWorld.row - fromWorld.row) + Math.abs(toWorld.col - fromWorld.col)
}
