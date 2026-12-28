import type { BattleEvent } from '@/types/battle/battleEvent'
import type { BattleOutcome } from '@/types/battle/battleOutcome'
import type { BattleKillDrops } from '@/types/tasks/battleKillDrops'
import type { BattleTaskDrops } from '@/types/tasks/battleTaskDrops'
import type { DungeonFightInfo } from '@/types/tasks/dungeonFightInfo'
import type { CombatTaskTimeEstimate } from '@/types/tasks/combatTaskTimeEstimate'
import type { TaskActivityLocation } from '@/types/tasks/taskActivityLocation'

export type DungeonTask = {
  kind: 'dungeon'
  id: string
  dungeonId: string
  dungeonName: string
  /** How many dungeon runs were queued. */
  amount: number
  /** Monster sequence for a single run. */
  sequence: DungeonFightInfo[]
  /** How many kills have already granted experience / quest drops. */
  grantedKills: number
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
  activityLocation?: TaskActivityLocation
} & CombatTaskTimeEstimate
