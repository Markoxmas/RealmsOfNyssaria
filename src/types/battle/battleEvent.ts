import type { BattleAttacker } from '@/types/battle/battleAttacker'

/** A single timed combat change produced by the battle simulator. */
export type BattleEvent = {
  at: number
  /** 0-based index of the fight within a multi-kill task. */
  battleIndex: number
  attacker: BattleAttacker
  /** Damage applied to the defender after defenses (0 when blocked). */
  damage: number
  characterHp: number
  characterMaxHp: number
  characterShield: number
  monsterHp: number
  isCrit: boolean
  isBlocked: boolean
  /** HP restored to the character from bloodsuck on this event. */
  heal: number
}
