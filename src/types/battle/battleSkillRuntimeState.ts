import type { ActiveBattleBuff } from '@/types/battle/activeBattleBuff'

/** Character skill timers that carry from one kill into the next fight. */
export type BattleSkillRuntimeState = {
  skillReadyAtById: Record<string, number>
  gcdReadyAt: number
  busyUntil: number
  /** Self-buffs still active on the character after the previous fight. */
  activeBuffs?: ActiveBattleBuff[]
}
