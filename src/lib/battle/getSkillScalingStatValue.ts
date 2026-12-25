import type { BattleCombatant } from '@/types/battle/battleCombatant'
import type { SkillScalingStat } from '@/types/skills/skillScalingStat'

/** Reads the combatant's scaling attribute for a skill. */
export function getSkillScalingStatValue(
  combatant: BattleCombatant,
  scalingStat: SkillScalingStat,
): number {
  if (scalingStat === 'dex') {
    return combatant.scalingDex
  }

  if (scalingStat === 'int') {
    return combatant.scalingInt
  }

  return combatant.scalingStr
}
