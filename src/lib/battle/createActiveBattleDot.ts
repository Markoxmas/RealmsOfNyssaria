import type { ActiveBattleDot } from '@/types/battle/activeBattleDot'
import type { BattleAttacker } from '@/types/battle/battleAttacker'
import type { DotSkill } from '@/types/skills/skill'

/** Starts a DoT at apply time; the first tick is scheduled after one interval. */
export function createActiveBattleDot(args: {
  skill: DotSkill
  source: BattleAttacker
  appliedAt: number
}): ActiveBattleDot {
  return {
    skillId: args.skill.id,
    source: args.source,
    appliedAt: args.appliedAt,
    expiresAt: args.appliedAt + args.skill.duration,
    nextTickIndex: 1,
    tickCount: args.skill.tickCount,
    duration: args.skill.duration,
  }
}
