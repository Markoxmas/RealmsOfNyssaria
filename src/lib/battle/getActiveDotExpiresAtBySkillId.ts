import type { ActiveBattleDot } from '@/types/battle/activeBattleDot'
import type { BattleAttacker } from '@/types/battle/battleAttacker'

/** Expiry times for DoTs this source still has on the opponent. */
export function getActiveDotExpiresAtBySkillId(args: {
  dots: ActiveBattleDot[]
  source: BattleAttacker
  nowMs: number
}): Record<string, number> {
  const expiresAtBySkillId: Record<string, number> = {}

  for (const dot of args.dots) {
    if (dot.source !== args.source || dot.expiresAt <= args.nowMs) {
      continue
    }

    expiresAtBySkillId[dot.skillId] = dot.expiresAt
  }

  return expiresAtBySkillId
}
