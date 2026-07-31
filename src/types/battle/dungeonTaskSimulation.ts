import type { BattleCharacter } from '@/types/battle/battleCharacter'
import type { BattleEvent } from '@/types/battle/battleEvent'
import type { BattleOutcome } from '@/types/battle/battleOutcome'
import type { BattleKillDrops } from '@/types/tasks/battleKillDrops'
import type { BattleTaskDrops } from '@/types/tasks/battleTaskDrops'
import type { DungeonFightInfo } from '@/types/tasks/dungeonFightInfo'

/** Full simulation for repeating a dungeon monster sequence. */
export type DungeonTaskSimulation = {
  id: string
  dungeonId: string
  dungeonName: string
  amount: number
  sequence: DungeonFightInfo[]
  startedAt: number
  endedAt: number
  events: BattleEvent[]
  characterAtEnd: BattleCharacter
  battlesCompleted: number
  outcome: BattleOutcome
  drops: BattleTaskDrops
  dropsByKill: BattleKillDrops[]
}
