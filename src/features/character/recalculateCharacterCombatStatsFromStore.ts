import type { AppThunk } from '@/app/appThunk'
import { defaultSkillTreesConfig } from '@/config/default/loaders/skillTrees'
import { characterCombatStatsRecalculated } from '@/features/character/characterCombatStatsRecalculated'
import { getSkillTreeStatBonuses } from '@/lib/skills/getSkillTreeStatBonuses'

/** Recomputes character combat stats using current skill-tree ranks. */
export function recalculateCharacterCombatStatsFromStore(): AppThunk {
  return (dispatch, getState) => {
    dispatch(
      characterCombatStatsRecalculated({
        extraBonuses: getSkillTreeStatBonuses(
          defaultSkillTreesConfig.skillTrees,
          getState().skills.skillTreeRanks,
        ),
      }),
    )
  }
}
