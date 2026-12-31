import { createAction } from '@reduxjs/toolkit'
import type { CharacterBonusStatTotals } from '@/types/character/characterBonusStatTotals'
import type { CharacterRatingStatTotals } from '@/types/character/characterRatingStatTotals'

/** Fired when combat stats should be recomputed from equipment and extra bonuses. */
export const characterCombatStatsRecalculated = createAction<{
  extraBonuses: CharacterBonusStatTotals
  extraRatings?: CharacterRatingStatTotals
}>('character/characterCombatStatsRecalculated')
