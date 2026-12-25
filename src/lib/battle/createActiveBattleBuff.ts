import { getBattleBuffTarget } from '@/lib/battle/getBattleBuffTarget'
import type { ActiveBattleBuff } from '@/types/battle/activeBattleBuff'
import type { BattleAttacker } from '@/types/battle/battleAttacker'
import type { BuffSkill } from '@/types/skills/skill'

/** Starts a buff at apply time; stats stay modified until `expiresAt`. */
export function createActiveBattleBuff(args: {
  skill: BuffSkill
  source: BattleAttacker
  appliedAt: number
}): ActiveBattleBuff {
  return {
    skillId: args.skill.id,
    source: args.source,
    target: getBattleBuffTarget(args.skill, args.source),
    appliedAt: args.appliedAt,
    expiresAt: args.appliedAt + args.skill.duration,
    affectedStats: args.skill.affectedStats.map((entry) => ({ ...entry })),
  }
}
