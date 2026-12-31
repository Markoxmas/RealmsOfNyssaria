import { characterItemStatIds } from '@/lib/character/characterItemStatIds'
import type { CharacterItemStatId } from '@/types/character/characterItemStatId'

const ids: ReadonlySet<string> = new Set(characterItemStatIds)

export function isCharacterItemStatId(value: unknown): value is CharacterItemStatId {
  return typeof value === 'string' && ids.has(value)
}