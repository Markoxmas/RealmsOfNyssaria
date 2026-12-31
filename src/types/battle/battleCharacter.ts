import type { BattleCombatant } from '@/types/battle/battleCombatant'
import type { LevelingCombatStats } from '@/types/character/levelingCombatStats'

/** Character snapshot used by battle simulation, including leveling bases. */
export type BattleCharacter = BattleCombatant &
  LevelingCombatStats & {
    /** Monster-kill EXP rate bonus copied from {@link Character}. */
    killExpRate: number
    /** Monster-kill gold rate bonus copied from {@link Character}. */
    killGoldRate: number
  }
