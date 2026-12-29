import type { ActiveBattleBuff } from '@/types/battle/activeBattleBuff'
import type { ActiveBattleDot } from '@/types/battle/activeBattleDot'

/** Character skill timers that carry from one kill into the next fight. */
export type BattleSkillRuntimeState = {
  skillReadyAtById: Record<string, number>
  gcdReadyAt: number
  busyUntil: number
  /** Self-buffs still active on the character after the previous fight. */
  activeBuffs?: ActiveBattleBuff[]
  /** Enemy DoTs that slide to the next monster after a win. */
  transferableDots?: ActiveBattleDot[]
  /** Enemy debuffs that slide to the next monster after a win. */
  transferableMonsterBuffs?: ActiveBattleBuff[]
}
