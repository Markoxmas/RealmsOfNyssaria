import { defaultMonstersById } from '@/config/default/loaders/monsters'
import { getBattleViewState } from '@/lib/battle/getBattleViewState'
import { monsterToBattleCombatant } from '@/lib/battle/monsterToBattleCombatant'
import { resumeBattleTaskSimulation } from '@/lib/battle/resumeBattleTaskSimulation'
import { resumeDungeonTaskSimulation } from '@/lib/battle/resumeDungeonTaskSimulation'
import { simulateBattleTask } from '@/lib/battle/simulateBattleTask'
import { simulateDungeonTask } from '@/lib/battle/simulateDungeonTask'
import { getDungeonBattleViewState } from '@/lib/battle/getDungeonBattleViewState'
import { applyBattleTaskSimulation } from '@/lib/tasks/applyBattleTaskSimulation'
import { getBattleCharacterChainStart } from '@/lib/tasks/getBattleCharacterChainStart'
import type { BattleCharacter } from '@/types/battle/battleCharacter'
import type { Character } from '@/types/character/character'
import type { DungeonTaskSimulation } from '@/types/battle/dungeonTaskSimulation'
import type { TaskItem } from '@/types/tasks/taskItem'

type RescheduleQueueFromIndexArgs = {
  items: TaskItem[]
  fromIndex: number
  queueResumeAt: number
  character: Character
  nowMs: number
  nextRandom?: () => number
}

function createRandom(nextRandom?: () => number): () => number {
  return nextRandom ?? (() => Math.random())
}

function applyDungeonTaskSimulation(
  task: Extract<TaskItem, { kind: 'dungeon' }>,
  simulation: DungeonTaskSimulation,
  characterHpAtStart: number,
  characterTotalHp: number,
): void {
  task.characterHpAtStart = characterHpAtStart
  task.characterTotalHp = characterTotalHp
  task.startedAt = simulation.startedAt
  task.endsAt = simulation.endedAt
  task.events = simulation.events
  task.outcome = simulation.outcome
  task.drops = simulation.drops
  task.dropsByKill = simulation.dropsByKill
  task.sequence = simulation.sequence
}

function isCombatInProgress(
  task: Extract<TaskItem, { kind: 'battle' | 'dungeon' | 'boss' }>,
  nowMs: number,
): boolean {
  return nowMs >= task.startedAt && nowMs < task.endsAt
}

function advanceBattleCharacterFromInProgressView(
  battleCharacter: BattleCharacter,
  task: Extract<TaskItem, { kind: 'battle' | 'dungeon' | 'boss' }>,
  nowMs: number,
): BattleCharacter {
  const view =
    task.kind === 'dungeon'
      ? getDungeonBattleViewState(task, nowMs)
      : getBattleViewState(task, nowMs)

  return {
    ...battleCharacter,
    hp: view.characterHp,
    maxHp: view.characterMaxHp,
  }
}

/**
 * Re-chains tasks after a cancellation or combat reconcile: profession tasks get new timestamps;
 * combat tasks are re-simulated so event timelines match current character power.
 */
export function rescheduleQueueFromIndex({
  items,
  fromIndex,
  queueResumeAt,
  character,
  nowMs,
  nextRandom: nextRandomArg,
}: RescheduleQueueFromIndexArgs): void {
  if (fromIndex < 0 || fromIndex >= items.length) {
    return
  }

  const nextRandom = createRandom(nextRandomArg)
  let cursor =
    fromIndex === 0 ? queueResumeAt : Math.max(queueResumeAt, items[fromIndex - 1].endsAt)
  let battleCharacter = getBattleCharacterChainStart({
    items,
    character,
    nowMs,
    fromIndex,
  })

  for (let index = fromIndex; index < items.length; index += 1) {
    const task = items[index]

    if (task.kind === 'travel') {
      const durationMs = task.endsAt - task.startedAt
      task.startedAt = cursor
      task.endsAt = cursor + durationMs
      cursor = task.endsAt
      continue
    }

    if (task.kind === 'gather' || task.kind === 'craft') {
      const durationMs = task.endsAt - task.startedAt
      task.startedAt = cursor
      task.endsAt = cursor + durationMs
      cursor = task.endsAt
      continue
    }

    if (task.kind === 'battle' || task.kind === 'boss') {
      const monster = defaultMonstersById[task.monsterId]
      if (!monster || battleCharacter.hp <= 0) {
        cursor = task.endsAt
        continue
      }

      const characterHpAtStart = battleCharacter.hp
      const characterTotalHp = battleCharacter.maxHp
      const collectUntil =
        task.kind === 'battle' && task.collectGoal
          ? {
              itemId: task.collectGoal.itemId,
              amount: task.collectGoal.amount,
            }
          : undefined

      if (isCombatInProgress(task, nowMs)) {
        const simulation = resumeBattleTaskSimulation({
          task,
          character: battleCharacter,
          monster: monsterToBattleCombatant(monster),
          nowMs,
          nextRandom,
          monsterExp: task.expPerKill,
          lowGold: monster.lowGold,
          highGold: monster.highGold,
          itemDrops: monster.drops ?? [],
        })

        task.monsterMaxHp = monster.hp
        applyBattleTaskSimulation(task, simulation, characterHpAtStart, characterTotalHp)
        battleCharacter = simulation.characterAtEnd
        cursor = task.endsAt
        continue
      }

      if (nowMs >= task.endsAt) {
        battleCharacter = advanceBattleCharacterFromInProgressView(battleCharacter, task, task.endsAt)
        cursor = task.endsAt
        continue
      }

      const simulation = simulateBattleTask({
        id: task.id,
        monsterId: task.monsterId,
        monsterName: task.monsterName,
        amount: task.kind === 'boss' ? 1 : task.amount - task.grantedKills,
        character: battleCharacter,
        monster: monsterToBattleCombatant(monster),
        monsterExp: task.expPerKill,
        lowGold: monster.lowGold,
        highGold: monster.highGold,
        itemDrops: monster.drops ?? [],
        startedAt: cursor,
        nextRandom,
        collectUntil,
      })

      if (simulation.battlesCompleted <= 0) {
        applyBattleTaskSimulation(task, simulation, characterHpAtStart, characterTotalHp)
        battleCharacter = simulation.characterAtEnd
        cursor = simulation.endedAt
        continue
      }

      task.monsterMaxHp = monster.hp
      task.startedAt = cursor
      applyBattleTaskSimulation(task, simulation, characterHpAtStart, characterTotalHp)
      battleCharacter = simulation.characterAtEnd
      cursor = simulation.endedAt
      continue
    }

    if (task.kind === 'dungeon') {
      const sequence = task.sequence
        .map((fight) => defaultMonstersById[fight.monsterId])
        .filter((monster): monster is NonNullable<typeof monster> => monster !== undefined)

      if (sequence.length === 0 || battleCharacter.hp <= 0) {
        cursor = task.endsAt
        continue
      }

      const characterHpAtStart = battleCharacter.hp
      const characterTotalHp = battleCharacter.maxHp

      if (isCombatInProgress(task, nowMs)) {
        const simulation = resumeDungeonTaskSimulation({
          task,
          sequence,
          character: battleCharacter,
          nowMs,
          nextRandom,
        })

        applyDungeonTaskSimulation(task, simulation, characterHpAtStart, characterTotalHp)
        battleCharacter = simulation.characterAtEnd
        cursor = task.endsAt
        continue
      }

      if (nowMs >= task.endsAt) {
        battleCharacter = advanceBattleCharacterFromInProgressView(battleCharacter, task, task.endsAt)
        cursor = task.endsAt
        continue
      }

      const simulation = simulateDungeonTask({
        id: task.id,
        dungeonId: task.dungeonId,
        dungeonName: task.dungeonName,
        amount: task.amount,
        sequence,
        character: battleCharacter,
        startedAt: cursor,
        nextRandom,
      })

      if (simulation.battlesCompleted <= 0) {
        applyDungeonTaskSimulation(task, simulation, characterHpAtStart, characterTotalHp)
        battleCharacter = simulation.characterAtEnd
        cursor = simulation.endedAt
        continue
      }

      applyDungeonTaskSimulation(task, simulation, characterHpAtStart, characterTotalHp)
      battleCharacter = simulation.characterAtEnd
      cursor = simulation.endedAt
    }
  }
}