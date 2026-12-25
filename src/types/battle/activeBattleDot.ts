import type { BattleAttacker } from '@/types/battle/battleAttacker'

/** One DoT currently ticking on the opponent of `source`. */
export type ActiveBattleDot = {
  skillId: string
  source: BattleAttacker
  appliedAt: number
  expiresAt: number
  /** 1-based index of the next tick still to resolve. */
  nextTickIndex: number
  tickCount: number
  duration: number
}
