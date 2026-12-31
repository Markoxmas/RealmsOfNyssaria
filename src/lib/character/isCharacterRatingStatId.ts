import { characterRatingStatIds } from '@/lib/character/characterRatingStatIds'
import type { CharacterRatingStatId } from '@/types/character/characterRatingStatId'

const ids: ReadonlySet<string> = new Set(characterRatingStatIds)

export function isCharacterRatingStatId(value: unknown): value is CharacterRatingStatId {
  return typeof value === 'string' && ids.has(value)
}