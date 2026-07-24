import type { BattleEvent } from '@/types/battle/battleEvent'
import type { BattleOutcome } from '@/types/battle/battleOutcome'
import type { BattleTaskDrops } from '@/types/tasks/battleTaskDrops'

export type BattleTask = {
  kind: 'battle'
  id: string
  monsterId: string
  monsterName: string
  amount: number
  monsterMaxHp: number
  /** Experience granted per defeated monster. */
  expPerKill: number
  /** How many kills have already granted experience to the character. */
  grantedKills: number
  characterName: string
  characterTotalHp: number
  characterHpAtStart: number
  startedAt: number
  endsAt: number
  events: BattleEvent[]
  outcome: BattleOutcome
  /** Pre-rolled loot claimed when the completed task is dismissed. */
  drops: BattleTaskDrops
}
