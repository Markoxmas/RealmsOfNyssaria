import { characterDirectItemStatIds } from '@/lib/character/characterDirectItemStatIds'
import { characterRatingStatIds } from '@/lib/character/characterRatingStatIds'
import type { CharacterItemStatId } from '@/types/character/characterItemStatId'

export const characterItemStatIds: readonly CharacterItemStatId[] = [
  ...characterDirectItemStatIds,
  ...characterRatingStatIds,
]