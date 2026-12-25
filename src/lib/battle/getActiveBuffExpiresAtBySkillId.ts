import type { ActiveBattleBuff } from '@/types/battle/activeBattleBuff'
import type { BattleAttacker } from '@/types/battle/battleAttacker'

/** Expiry times for buffs this source still has active. */
export function getActiveBuffExpiresAtBySkillId(args: {
  buffs: ActiveBattleBuff[]
  source: BattleAttacker
  nowMs: number
}): Record<string, number> {
  const expiresAtBySkillId: Record<string, number> = {}

  for (const buff of args.buffs) {
    if (buff.source !== args.source || buff.expiresAt <= args.nowMs) {
      continue
    }

    expiresAtBySkillId[buff.skillId] = buff.expiresAt
  }

  return expiresAtBySkillId
}
