import { characterRatingStatIds } from '@/lib/character/characterRatingStatIds'
import type { CharacterRatingStatTotals } from '@/types/character/characterRatingStatTotals'

export function createEmptyCharacterRatingStatTotals(): CharacterRatingStatTotals {
  const totals = {} as CharacterRatingStatTotals
  for (const statId of characterRatingStatIds) {
    totals[statId] = 0
  }
  return totals
}