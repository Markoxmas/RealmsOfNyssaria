import type { BattleEvent } from '@/types/battle/battleEvent'
import type { BattleOutcome } from '@/types/battle/battleOutcome'

export type BattleResult = {
  events: BattleEvent[]
  startedAt: number
  endedAt: number
  characterHp: number
  characterShield: number
  monsterHp: number
  outcome: BattleOutcome
}
