import type { CharacterRatingStatTotals } from '@/types/character/characterRatingStatTotals'
import type { GameRatingPerPercentConfig } from '@/types/game/gameRatingConversionConfig'

export type RatingDerivedCombatFractions = {
  atkSpeed: number
  critRate: number
  critDamage: number
  blockRate: number
  bloodsuck: number
  absorb: number
}

function ratingToFraction(rating: number, ratingPerPercent: number): number {
  if (!Number.isFinite(rating) || rating <= 0) {
    return 0
  }
  if (!Number.isFinite(ratingPerPercent) || ratingPerPercent <= 0) {
    return 0
  }
  return rating / ratingPerPercent / 100
}

/** Maps summed gear ratings to fractional combat stats before class bases and skill-tree bonuses. */
export function convertCharacterRatingTotalsToCombatFractions(
  ratings: CharacterRatingStatTotals,
  ratingPerPercent: GameRatingPerPercentConfig,
): RatingDerivedCombatFractions {
  return {
    atkSpeed: ratingToFraction(ratings.haste, ratingPerPercent.haste),
    critRate: ratingToFraction(ratings.precision, ratingPerPercent.precision),
    critDamage: ratingToFraction(ratings.ferocity, ratingPerPercent.ferocity),
    blockRate: ratingToFraction(ratings.fortitude, ratingPerPercent.fortitude),
    bloodsuck: ratingToFraction(ratings.vampirism, ratingPerPercent.vampirism),
    absorb: ratingToFraction(ratings.resistance, ratingPerPercent.resistance),
  }
}