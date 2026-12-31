import { createAction } from '@reduxjs/toolkit'
import type { CharacterBonusStatTotals } from '@/types/character/characterBonusStatTotals'
import type { CharacterRatingStatTotals } from '@/types/character/characterRatingStatTotals'
import type { CharacterKillRewardRateTotals } from '@/types/character/characterKillRewardRateTotals'

/** Fired when combat stats should be recomputed from equipment and extra bonuses. */
export const characterCombatStatsRecalculated = createAction<{
  extraBonuses: CharacterBonusStatTotals
  extraRatings?: CharacterRatingStatTotals
  extraKillRewardRates?: CharacterKillRewardRateTotals
}>('character/characterCombatStatsRecalculated')
