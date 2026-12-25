import type { BattleAttacker } from '@/types/battle/battleAttacker'

/** One channel still in progress for `source`. */
export type ActiveBattleChannel = {
  skillId: string
  source: BattleAttacker
  startedAt: number
  endsAt: number
  /** 1-based index of the next tick still to resolve. */
  nextTickIndex: number
  tickCount: number
  duration: number
}
