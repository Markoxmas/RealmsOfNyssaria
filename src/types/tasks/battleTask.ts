import type { BattleEvent } from '@/types/battle/battleEvent'
import type { BattleOutcome } from '@/types/battle/battleOutcome'
import type { BattleKillDrops } from '@/types/tasks/battleKillDrops'
import type { BattleTaskCollectGoal } from '@/types/tasks/battleTaskCollectGoal'
import type { BattleTaskDrops } from '@/types/tasks/battleTaskDrops'
import type { CombatTaskTimeEstimate } from '@/types/tasks/combatTaskTimeEstimate'
import type { TaskActivityLocation } from '@/types/tasks/taskActivityLocation'

export type BattleTask = {
  kind: 'battle'
  id: string
  monsterId: string
  monsterName: string
  amount: number
  monsterMaxHp: number
  /** Experience granted per defeated monster. */
  expPerKill: number
  /** How many kills have already granted experience / quest drops. */
  grantedKills: number
  /** Last event index whose consumable uses were removed from inventory (-1 = none). */
  consumableInventoryEventCursor?: number
  characterName: string
  characterTotalHp: number
  characterHpAtStart: number
  characterTotalResource: number
  characterResourceAtStart: number
  startedAt: number
  endsAt: number
  events: BattleEvent[]
  outcome: BattleOutcome
  /** Deferred loot (gold + gear) claimed when the completed task is dismissed. */
  drops: BattleTaskDrops
  /** Per-kill loot timeline for real-time quest item grants. */
  dropsByKill: BattleKillDrops[]
  /** When set, the task farms this quest item until the goal is met. */
  collectGoal?: BattleTaskCollectGoal
  activityLocation?: TaskActivityLocation
} & CombatTaskTimeEstimate
