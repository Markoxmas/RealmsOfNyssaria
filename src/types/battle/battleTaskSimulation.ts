import type { BattleCharacter } from '@/types/battle/battleCharacter'
import type { BattleEvent } from '@/types/battle/battleEvent'
import type { BattleOutcome } from '@/types/battle/battleOutcome'
import type { BattleKillDrops } from '@/types/tasks/battleKillDrops'
import type { BattleTaskDrops } from '@/types/tasks/battleTaskDrops'

/** Full simulation for killing copies of one monster type. */
export type BattleTaskSimulation = {
  id: string
  monsterId: string
  monsterName: string
  amount: number
  startedAt: number
  endedAt: number
  events: BattleEvent[]
  characterHpAtEnd: number
  characterShieldAtEnd: number
  characterAtEnd: BattleCharacter
  battlesCompleted: number
  outcome: BattleOutcome
  /** Deferred loot (gold + non-quest items) claimed via the loot modal. */
  drops: BattleTaskDrops
  /** Per-kill loot used for real-time quest item grants. */
  dropsByKill: BattleKillDrops[]
}
