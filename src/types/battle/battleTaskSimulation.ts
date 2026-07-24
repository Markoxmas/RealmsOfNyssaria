import type { BattleCharacter } from '@/types/battle/battleCharacter'
import type { BattleEvent } from '@/types/battle/battleEvent'
import type { BattleOutcome } from '@/types/battle/battleOutcome'
import type { BattleTaskDrops } from '@/types/tasks/battleTaskDrops'

/** Full simulation for killing `amount` copies of one monster type. */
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
  drops: BattleTaskDrops
}
