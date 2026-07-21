import type { BattleAttacker } from '@/types/battle/battleAttacker'

/** A single timed combat change produced by the battle simulator. */
export type BattleEvent = {
  at: number
  /** 0-based index of the fight within a multi-kill task. */
  battleIndex: number
  attacker: BattleAttacker
  /** Hit points removed from the defender. */
  damage: number
  characterHp: number
  monsterHp: number
}
