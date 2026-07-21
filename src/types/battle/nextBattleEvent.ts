import type { BattleAttacker } from '@/types/battle/battleAttacker'

/** Scheduled attack that should occur next in an ongoing fight. */
export type NextBattleEvent = {
  at: number
  attacker: BattleAttacker
}
