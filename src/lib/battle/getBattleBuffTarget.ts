import type { BattleAttacker } from '@/types/battle/battleAttacker'
import type { BuffSkill } from '@/types/skills/skill'

/** Resolves whether a buff lands on the caster or the opponent. */
export function getBattleBuffTarget(
  skill: BuffSkill,
  source: BattleAttacker,
): BattleAttacker {
  if (skill.affected === 'self') {
    return source
  }

  return source === 'character' ? 'monster' : 'character'
}
