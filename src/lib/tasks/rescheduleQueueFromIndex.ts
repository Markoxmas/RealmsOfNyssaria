import { defaultMonstersById } from '@/config/default/loaders/monsters'
import { characterToBattleCharacter } from '@/lib/battle/characterToBattleCharacter'
import { getBattleViewState } from '@/lib/battle/getBattleViewState'
import { monsterToBattleCombatant } from '@/lib/battle/monsterToBattleCombatant'
import { simulateBattleTask } from '@/lib/battle/simulateBattleTask'
import { simulateDungeonTask } from '@/lib/battle/simulateDungeonTask'
import { getDungeonBattleViewState } from '@/lib/battle/getDungeonBattleViewState'
import { applyBattleTaskSimulation } from '@/lib/tasks/applyBattleTaskSimulation'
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

/**
 * Re-chains tasks after a cancellation: profession tasks get new timestamps;
 * combat tasks are re-simulated so event timelines match their slot.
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
  let battleCharacter: BattleCharacter = characterToBattleCharacter(character)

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
      if (task.grantedKills > 0 && nowMs >= task.startedAt && nowMs < task.endsAt) {
        cursor = task.endsAt
        const view = getBattleViewState(task, nowMs)
        battleCharacter = {
          ...battleCharacter,
          hp: view.characterHp,
          maxHp: view.characterMaxHp,
        }
        continue
      }

      const monster = defaultMonstersById[task.monsterId]
      if (!monster || battleCharacter.hp <= 0) {
        cursor = task.endsAt
        continue
      }

      const characterHpAtStart = battleCharacter.hp
      const characterTotalHp = battleCharacter.maxHp
      const simulation = simulateBattleTask({
        id: task.id,
        monsterId: task.monsterId,
        monsterName: task.monsterName,
        amount: task.kind === 'boss' ? 1 : task.amount,
        character: battleCharacter,
        monster: monsterToBattleCombatant(monster),
        monsterExp: task.expPerKill,
        lowGold: monster.lowGold,
        highGold: monster.highGold,
        itemDrops: monster.drops ?? [],
        startedAt: cursor,
        nextRandom,
        collectUntil:
          task.kind === 'battle' && task.collectGoal
            ? {
                itemId: task.collectGoal.itemId,
                amount: task.collectGoal.amount,
              }
            : undefined,
      })

      if (simulation.battlesCompleted <= 0) {
        applyBattleTaskSimulation(task, simulation, characterHpAtStart, characterTotalHp)
        task.grantedKills = 0
        battleCharacter = simulation.characterAtEnd
        cursor = simulation.endedAt
        continue
      }

      task.monsterMaxHp = monster.hp
      applyBattleTaskSimulation(task, simulation, characterHpAtStart, characterTotalHp)
      task.grantedKills = 0
      battleCharacter = simulation.characterAtEnd
      cursor = simulation.endedAt
      continue
    }

    if (task.kind === 'dungeon') {
      if (task.grantedKills > 0 && nowMs >= task.startedAt && nowMs < task.endsAt) {
        cursor = task.endsAt
        const view = getDungeonBattleViewState(task, nowMs)
        battleCharacter = {
          ...battleCharacter,
          hp: view.characterHp,
          maxHp: view.characterMaxHp,
        }
        continue
      }

      const sequence = task.sequence
        .map((fight) => defaultMonstersById[fight.monsterId])
        .filter((monster): monster is NonNullable<typeof monster> => monster !== undefined)

      if (sequence.length === 0 || battleCharacter.hp <= 0) {
        cursor = task.endsAt
        continue
      }

      const characterHpAtStart = battleCharacter.hp
      const characterTotalHp = battleCharacter.maxHp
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
        task.grantedKills = 0
        battleCharacter = simulation.characterAtEnd
        cursor = simulation.endedAt
        continue
      }

      applyDungeonTaskSimulation(task, simulation, characterHpAtStart, characterTotalHp)
      task.grantedKills = 0
      battleCharacter = simulation.characterAtEnd
      cursor = simulation.endedAt
    }
  }
}