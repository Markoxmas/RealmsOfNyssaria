import type { BossRespawnInterval } from '@/types/bosses/bossRespawnInterval'
import type { BattleEvent } from '@/types/battle/battleEvent'
import type { BattleOutcome } from '@/types/battle/battleOutcome'
import type { BattleKillDrops } from '@/types/tasks/battleKillDrops'
import type { BattleTaskDrops } from '@/types/tasks/battleTaskDrops'
import type { CombatTaskTimeEstimate } from '@/types/tasks/combatTaskTimeEstimate'
import type { TaskActivityLocation } from '@/types/tasks/taskActivityLocation'

export type BossTask = {
  kind: 'boss'
  id: string
  monsterId: string
  monsterName: string
  /** Always 1 — a boss fight is a single encounter. */
  amount: 1
  monsterMaxHp: number
  /** Experience granted when the boss is defeated. */
  expPerKill: number
  /** Grid-aligned respawn schedule snapshot from monster config at queue time. */
  respawnInterval: BossRespawnInterval
  /** How many kills have already granted experience / quest drops (0 or 1). */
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
