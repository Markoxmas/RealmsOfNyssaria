import type { CharacterMapLocation } from '@/types/character/characterMapLocation'

export function characterMapLocationKey(location: CharacterMapLocation): string {
  return `${location.partId}:${location.row}:${location.col}`
}
