import type { AppThunk } from '@/app/appThunk'
import { characterCombatStatsRecalculated } from '@/features/character/characterCombatStatsRecalculated'
import { getCharacterExtraCombatContributions } from '@/lib/character/getCharacterExtraCombatContributions'
/** Recomputes character combat stats using skill-tree ranks and active pet buffs. */
export function recalculateCharacterCombatStatsFromStore(): AppThunk {
  return (dispatch, getState) => {
    const state = getState()
    const { extraBonuses, extraRatings, extraKillRewardRates } = getCharacterExtraCombatContributions({
      skillTreeRanks: state.skills.skillTreeRanks,
      activePetBuffAbilityKeys: state.pets.activeBuffAbilityKeys,
    })

    dispatch(
      characterCombatStatsRecalculated({
        extraBonuses,
        extraRatings,
        extraKillRewardRates,
      }),
    )
  }
}