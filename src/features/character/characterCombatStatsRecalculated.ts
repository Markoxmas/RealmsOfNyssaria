import { createAction } from '@reduxjs/toolkit'
import type { CharacterBonusStatTotals } from '@/types/character/characterBonusStatTotals'

/** Fired when combat stats should be recomputed from equipment and extra bonuses. */
export const characterCombatStatsRecalculated = createAction<{
  extraBonuses: CharacterBonusStatTotals
}>('character/characterCombatStatsRecalculated')
