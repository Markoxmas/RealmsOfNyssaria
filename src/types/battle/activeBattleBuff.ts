import type { BattleAttacker } from '@/types/battle/battleAttacker'
import type { SkillAffectedStat } from '@/types/skills/skillAffectedStat'

/** One buff or debuff currently modifying a combatant's stats. */
export type ActiveBattleBuff = {
  skillId: string
  source: BattleAttacker
  target: BattleAttacker
  appliedAt: number
  expiresAt: number
  affectedStats: SkillAffectedStat[]
}
