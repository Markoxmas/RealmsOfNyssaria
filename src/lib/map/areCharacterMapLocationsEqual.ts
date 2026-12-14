import type { CharacterMapLocation } from '@/types/character/characterMapLocation'

export function areCharacterMapLocationsEqual(
  a: CharacterMapLocation,
  b: CharacterMapLocation,
): boolean {
  return a.partId === b.partId && a.row === b.row && a.col === b.col
}