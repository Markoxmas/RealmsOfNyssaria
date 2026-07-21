import type { BattleEvent } from '@/types/battle/battleEvent'
import type { BattleOutcome } from '@/types/battle/battleOutcome'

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
  battlesCompleted: number
  outcome: BattleOutcome
}
