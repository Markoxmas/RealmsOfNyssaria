import type { CharacterRatingStatTotals } from '@/types/character/characterRatingStatTotals'

export function addCharacterRatingStatTotals(
  target: CharacterRatingStatTotals,
  source: CharacterRatingStatTotals,
): void {
  for (const key of Object.keys(source) as (keyof CharacterRatingStatTotals)[]) {
    target[key] += source[key]
  }
}