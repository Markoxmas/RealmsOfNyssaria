import type { BattleEvent } from '@/types/battle/battleEvent'
import type { BattleOutcome } from '@/types/battle/battleOutcome'

export type BattleTask = {
  kind: 'battle'
  id: string
  monsterId: string
  monsterName: string
  amount: number
  monsterMaxHp: number
  characterName: string
  characterTotalHp: number
  characterHpAtStart: number
  startedAt: number
  endsAt: number
  events: BattleEvent[]
  outcome: BattleOutcome
}
