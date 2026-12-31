import { restoreBattleCharacterAfterResurrection } from '@/lib/battle/restoreBattleCharacterAfterResurrection'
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
import { syncCombatTaskEstimateEpoch } from '@/lib/tasks/syncCombatTaskEstimateEpoch'
import type { BattleCharacter } from '@/types/battle/battleCharacter'
import type { Character } from '@/types/character/character'
import type { DungeonTaskSimulation } from '@/types/battle/dungeonTaskSimulation'
import { getBattleConsumableSimContext } from '@/lib/battle/getBattleConsumableSimContext'
import type { InventorySlot } from '@/types/inventory/inventorySlot'
import type { ConsumableLoadout } from '@/types/skills/consumableLoadout'
import type { SkillLoadout } from '@/types/skills/skillLoadout'
import type { BattleTask } from '@/types/tasks/battleTask'
import type { TaskItem } from '@/types/tasks/taskItem'

type RescheduleQueueFromIndexArgs = {
  items: TaskItem[]
  fromIndex: number
  queueResumeAt: number
  character: Character
  skillLoadout: SkillLoadout
  consumableLoadout: ConsumableLoadout
  autoUseHpThresholdPercent: number
  autoUseResourceThresholdPercent: number
  inventorySlots: InventorySlot[]
  nowMs: number
  nextRandom?: () => number
  getCollectCollectedAmount?: (task: BattleTask) => number | undefined
  /** When true, do not re-run deterministic Est. after re-sim (e.g. kill EXP only). */
  skipCombatEstimateRefresh?: boolean
  /** Resets elapsed / Est. epoch when refreshing Est. (gear / quest power changes). */
  resetCombatEstimateEpoch?: boolean
}

function createRandom(nextRandom?: () => number): () => number {
  return nextRandom ?? (() => Math.random())
}

function applyDungeonTaskSimulation(
  task: Extract<TaskItem, { kind: 'dungeon' }>,
  simulation: DungeonTaskSimulation,
  characterHpAtStart: number,
  characterTotalHp: number,
  characterResourceAtStart: number,
  characterTotalResource: number,
): void {
  task.characterHpAtStart = characterHpAtStart
  task.characterTotalHp = characterTotalHp
  task.characterResourceAtStart = characterResourceAtStart
  task.characterTotalResource = characterTotalResource
  task.startedAt = simulation.startedAt
  task.endsAt = simulation.endedAt
  task.events = simulation.events
  task.outcome = simulation.outcome
  task.drops = simulation.drops
  task.dropsByKill = simulation.dropsByKill
  task.sequence = simulation.sequence
}

function refreshCombatTaskEstimate(
  task: Extract<TaskItem, { kind: 'battle' | 'dungeon' | 'boss' }>,
  character: Character,
  skillLoadout: SkillLoadout,
  nowMs: number,
  getCollectCollectedAmount: ((task: BattleTask) => number | undefined) | undefined,
  resetElapsedEpoch: boolean,
): void {
  const collectCollectedAmount =
    task.kind === 'battle' ? getCollectCollectedAmount?.(task) : undefined

  syncCombatTaskEstimateEpoch({
    task,
    character,
    skillLoadout,
    nowMs,
    collectCollectedAmount,
    resetElapsedEpoch: resetElapsedEpoch,
  })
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
    resource: view.characterResource,
    maxResource: view.characterMaxResource,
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
  skillLoadout,
  consumableLoadout,
  autoUseHpThresholdPercent,
  autoUseResourceThresholdPercent,
  inventorySlots,
  nowMs,
  nextRandom: nextRandomArg,
  getCollectCollectedAmount,
  skipCombatEstimateRefresh = false,
  resetCombatEstimateEpoch = false,
}: RescheduleQueueFromIndexArgs): void {
  if (fromIndex < 0 || fromIndex >= items.length) {
    return
  }

  const nextRandom = createRandom(nextRandomArg)
  const maybeRefreshEstimate = (task: Extract<TaskItem, { kind: 'battle' | 'dungeon' | 'boss' }>) => {
    if (skipCombatEstimateRefresh) {
      return
    }

    refreshCombatTaskEstimate(
      task,
      character,
      skillLoadout,
      nowMs,
      getCollectCollectedAmount,
      resetCombatEstimateEpoch,
    )
  }
  let cursor =
    fromIndex === 0 ? queueResumeAt : Math.max(queueResumeAt, items[fromIndex - 1].endsAt)
  let battleCharacter = getBattleCharacterChainStart({
    items,
    character,
    skillLoadout,
    nowMs,
    fromIndex,
  })
  const consumables = getBattleConsumableSimContext({
    character,
    consumableLoadout,
    inventorySlots,
    autoUseHpThresholdPercent,
    autoUseResourceThresholdPercent,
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

    if (task.kind === 'resurrection') {
      const durationMs = task.endsAt - task.startedAt
      task.startedAt = cursor
      task.endsAt = cursor + durationMs
      cursor = task.endsAt
      battleCharacter = restoreBattleCharacterAfterResurrection(battleCharacter)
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
      const characterResourceAtStart = battleCharacter.resource ?? 0
      const characterTotalResource = battleCharacter.maxResource ?? 0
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
          consumables,
        })

        task.monsterMaxHp = monster.hp
        applyBattleTaskSimulation(
          task,
          simulation,
          characterHpAtStart,
          characterTotalHp,
          characterResourceAtStart,
          characterTotalResource,
        )
        maybeRefreshEstimate(task)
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
        consumables,
      })

      if (simulation.battlesCompleted <= 0) {
        applyBattleTaskSimulation(
          task,
          simulation,
          characterHpAtStart,
          characterTotalHp,
          characterResourceAtStart,
          characterTotalResource,
        )
        maybeRefreshEstimate(task)
        battleCharacter = simulation.characterAtEnd
        cursor = simulation.endedAt
        continue
      }

      task.monsterMaxHp = monster.hp
      task.startedAt = cursor
      applyBattleTaskSimulation(
        task,
        simulation,
        characterHpAtStart,
        characterTotalHp,
        characterResourceAtStart,
        characterTotalResource,
      )
      maybeRefreshEstimate(task)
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
      const characterResourceAtStart = battleCharacter.resource ?? 0
      const characterTotalResource = battleCharacter.maxResource ?? 0

      if (isCombatInProgress(task, nowMs)) {
        const simulation = resumeDungeonTaskSimulation({
          task,
          sequence,
          character: battleCharacter,
          nowMs,
          nextRandom,
          consumables,
        })

        applyDungeonTaskSimulation(
          task,
          simulation,
          characterHpAtStart,
          characterTotalHp,
          characterResourceAtStart,
          characterTotalResource,
        )
        maybeRefreshEstimate(task)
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
        consumables,
      })

      if (simulation.battlesCompleted <= 0) {
        applyDungeonTaskSimulation(
          task,
          simulation,
          characterHpAtStart,
          characterTotalHp,
          characterResourceAtStart,
          characterTotalResource,
        )
        maybeRefreshEstimate(task)
        battleCharacter = simulation.characterAtEnd
        cursor = simulation.endedAt
        continue
      }

      applyDungeonTaskSimulation(
          task,
          simulation,
          characterHpAtStart,
          characterTotalHp,
          characterResourceAtStart,
          characterTotalResource,
        )
      maybeRefreshEstimate(task)
      battleCharacter = simulation.characterAtEnd
      cursor = simulation.endedAt
    }
  }
}