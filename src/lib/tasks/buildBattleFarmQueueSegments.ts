import { restoreBattleCharacterAfterResurrection } from '@/lib/battle/restoreBattleCharacterAfterResurrection'
import { simulateBattleTask } from '@/lib/battle/simulateBattleTask'
import { createBattleTaskFromSimulation } from '@/lib/tasks/createBattleTaskFromSimulation'
import type { BattleCharacter } from '@/types/battle/battleCharacter'
import type { BattleCombatant } from '@/types/battle/battleCombatant'
import type { BattleConsumableSimState } from '@/types/battle/battleConsumableSimState'
import type { MonsterItemDrop } from '@/types/monsters/monsterItemDrop'
import type { BattleTask } from '@/types/tasks/battleTask'
import type { BattleTaskCollectGoal } from '@/types/tasks/battleTaskCollectGoal'
import type { ResurrectionTask } from '@/types/tasks/resurrectionTask'
import type { TaskActivityLocation } from '@/types/tasks/taskActivityLocation'
import type { TaskItem } from '@/types/tasks/taskItem'

export type BuildBattleFarmQueueSegmentsArgs = {
  monsterId: string
  monsterName: string
  amount: number
  monster: BattleCombatant
  monsterExp: number
  lowGold: number
  highGold: number
  itemDrops: MonsterItemDrop[]
  character: BattleCharacter
  cursor: number
  resurrectionDurationMs: number
  consumables?: BattleConsumableSimState
  nextRandom: () => number
  createId: () => string
  characterName: string
  characterTotalHp: number
  characterTotalResource: number
  activityLocation?: TaskActivityLocation
  collectGoal?: BattleTaskCollectGoal
}

export type BuildBattleFarmQueueSegmentsResult = {
  tasks: TaskItem[]
  battleTasks: BattleTask[]
  character: BattleCharacter
  cursor: number
}

/**
 * Simulates battle farm kills with death/resurrection splits: each death completes a
 * battle task segment, inserts a non-cancelable resurrection wait, then continues.
 */
export function buildBattleFarmQueueSegments(
  args: BuildBattleFarmQueueSegmentsArgs,
): BuildBattleFarmQueueSegmentsResult {
  const tasks: TaskItem[] = []
  const battleTasks: BattleTask[] = []
  let character = args.character
  let cursor = args.cursor
  let remainingKills = args.amount

  while (remainingKills > 0 && character.hp > 0) {
    const characterHpAtStart = character.hp
    const characterResourceAtStart = character.resource ?? 0
    const characterTotalHp = character.maxHp

    const simulation = simulateBattleTask({
      id: args.createId(),
      monsterId: args.monsterId,
      monsterName: args.monsterName,
      amount: remainingKills,
      character,
      monster: args.monster,
      monsterExp: args.monsterExp,
      lowGold: args.lowGold,
      highGold: args.highGold,
      itemDrops: args.itemDrops,
      startedAt: cursor,
      nextRandom: args.nextRandom,
      consumables: args.consumables,
    })

    character = simulation.characterAtEnd
    cursor = simulation.endedAt

    if (simulation.battlesCompleted <= 0) {
      break
    }

    const battleTask = createBattleTaskFromSimulation({
      simulation,
      segmentKillCount: simulation.battlesCompleted,
      monster: args.monster,
      expPerKill: args.monsterExp,
      characterName: args.characterName,
      characterTotalHp,
      characterHpAtStart,
      characterTotalResource: args.characterTotalResource,
      characterResourceAtStart,
      activityLocation: args.activityLocation,
      collectGoal: args.collectGoal,
    })

    tasks.push(battleTask)
    battleTasks.push(battleTask)
    remainingKills -= simulation.battlesCompleted

    if (simulation.outcome === 'characterWon' || remainingKills <= 0) {
      break
    }

    if (simulation.outcome !== 'monsterWon') {
      break
    }

    const resurrectionTask: ResurrectionTask = {
      kind: 'resurrection',
      id: args.createId(),
      monsterId: args.monsterId,
      monsterName: args.monsterName,
      characterName: args.characterName,
      characterTotalHp: character.maxHp,
      characterTotalResource: args.characterTotalResource,
      startedAt: cursor,
      endsAt: cursor + args.resurrectionDurationMs,
      activityLocation: args.activityLocation,
    }

    tasks.push(resurrectionTask)
    cursor = resurrectionTask.endsAt
    character = restoreBattleCharacterAfterResurrection(character)
  }

  return { tasks, battleTasks, character, cursor }
}