import { createSlice, type PayloadAction } from '@reduxjs/toolkit'
import { battleKillsCompleted } from '@/features/tasks/battleKillsCompleted'
import { battleLootCollected } from '@/features/tasks/battleLootCollected'
import { craftUnitsCompleted } from '@/features/tasks/craftUnitsCompleted'
import { gatherUnitsCompleted } from '@/features/tasks/gatherUnitsCompleted'
import { combatTasksReconciled } from '@/features/tasks/combatTasksReconciled'
import { taskCancellationApplied } from '@/features/tasks/taskCancellationApplied'
import { travelArrived } from '@/features/tasks/travelArrived'
import {
  appendTravelBeforeActivity,
  type TaskQueueTravelContext,
} from '@/lib/tasks/appendTravelBeforeActivity'
import { rescheduleQueueFromIndex } from '@/lib/tasks/rescheduleQueueFromIndex'
import { isBossRespawnInterval } from '@/lib/bosses/isBossRespawnInterval'
import { defaultGameConfig } from '@/config/default/loaders/game'
import { getCombatResurrectionDurationMs } from '@/lib/game/getCombatResurrectionDurationMs'
import { buildBattleFarmQueueSegments } from '@/lib/tasks/buildBattleFarmQueueSegments'
import { createBattleTaskFromSimulation } from '@/lib/tasks/createBattleTaskFromSimulation'
import { simulateBattleTask } from '@/lib/battle/simulateBattleTask'
import { simulateDungeonTask } from '@/lib/battle/simulateDungeonTask'
import { getDungeonTotalFights } from '@/lib/dungeons/getDungeonTotalFights'
import { buildCraftTasks, type CraftQueueItem } from '@/lib/tasks/buildCraftTasks'
import { buildGatherTasks, type GatherQueueItem } from '@/lib/tasks/buildGatherTasks'
import { getTaskQueueEndsAt } from '@/lib/tasks/getTaskQueueEndsAt'
import { getBattleCombatProfileFingerprint } from '@/lib/battle/getBattleCombatProfileFingerprint'
import { getBattleConsumableSimContext } from '@/lib/battle/getBattleConsumableSimContext'
import { syncCombatTaskEstimateEpoch } from '@/lib/tasks/syncCombatTaskEstimateEpoch'
import type { BattleCharacter } from '@/types/battle/battleCharacter'
import type { Character } from '@/types/character/character'
import type { ConsumableLoadout } from '@/types/skills/consumableLoadout'
import type { SkillLoadout } from '@/types/skills/skillLoadout'
import type { InventorySlot } from '@/types/inventory/inventorySlot'
import { consumableInventorySynced } from '@/features/tasks/consumableInventorySynced'
import type { BattleCombatant } from '@/types/battle/battleCombatant'
import type { BossTask } from '@/types/tasks/bossTask'
import type { DungeonTask } from '@/types/tasks/dungeonTask'
import type { BossRespawnInterval } from '@/types/bosses/bossRespawnInterval'
import type { Monster } from '@/types/monsters/monster'
import type { MonsterItemDrop } from '@/types/monsters/monsterItemDrop'
import type { TaskItem } from '@/types/tasks/taskItem'

type TasksState = {
  items: TaskItem[]
  combatProfileFingerprint: string
}

type GatherQueuedPayload = {
  professionName: string
  items: GatherQueueItem[]
  queuedAt: number
  travel?: TaskQueueTravelContext
}

type CraftQueuedPayload = {
  professionId: string
  professionName: string
  items: CraftQueueItem[]
  queuedAt: number
}

export type BattleQueueMonster = {
  monsterId: string
  monsterName: string
  amount: number
  monster: BattleCombatant
  monsterExp: number
  lowGold: number
  highGold: number
  itemDrops: MonsterItemDrop[]
  collectUntil?: {
    itemId: string
    itemName: string
    amount: number
    inventoryBaseline: number
  }
}

type BattleQueuedPayload = {
  characterName: string
  characterTotalHp: number
  characterTotalResource: number
  character: BattleCharacter
  estimationCharacter: Character
  skillLoadout: SkillLoadout
  consumableLoadout: ConsumableLoadout
  autoUseHpThresholdPercent: number
  autoUseResourceThresholdPercent: number
  inventorySlots: InventorySlot[]
  monsters: BattleQueueMonster[]
  queuedAt: number
  travel?: TaskQueueTravelContext
}

type DungeonQueueEntry = {
  dungeonId: string
  dungeonName: string
  amount: number
  sequence: Monster[]
}

type DungeonQueuedPayload = {
  characterName: string
  characterTotalHp: number
  characterTotalResource: number
  character: BattleCharacter
  estimationCharacter: Character
  skillLoadout: SkillLoadout
  consumableLoadout: ConsumableLoadout
  autoUseHpThresholdPercent: number
  autoUseResourceThresholdPercent: number
  inventorySlots: InventorySlot[]
  dungeons: DungeonQueueEntry[]
  queuedAt: number
  travel?: TaskQueueTravelContext
}

type BossQueuedPayload = {
  characterName: string
  characterTotalHp: number
  characterTotalResource: number
  character: BattleCharacter
  estimationCharacter: Character
  skillLoadout: SkillLoadout
  consumableLoadout: ConsumableLoadout
  autoUseHpThresholdPercent: number
  autoUseResourceThresholdPercent: number
  inventorySlots: InventorySlot[]
  monsterId: string
  monsterName: string
  monster: BattleCombatant
  monsterExp: number
  lowGold: number
  highGold: number
  itemDrops: MonsterItemDrop[]
  respawnInterval: BossRespawnInterval
  queuedAt: number
  travel?: TaskQueueTravelContext
}

const initialState: TasksState = {
  items: [],
  combatProfileFingerprint: '',
}

const tasksSlice = createSlice({
  name: 'tasks',
  initialState,
  reducers: {
    gatherQueued(state, action: PayloadAction<GatherQueuedPayload>) {
      const lastEndsAt = getTaskQueueEndsAt(state.items)
      let queueStartsAt =
        lastEndsAt === undefined ? action.payload.queuedAt : Math.max(lastEndsAt, action.payload.queuedAt)

      const travelResult = appendTravelBeforeActivity(
        state.items,
        action.payload.travel,
        queueStartsAt,
        () => crypto.randomUUID(),
      )
      if (travelResult.travelBlocked) {
        return
      }
      queueStartsAt = travelResult.queueStartsAt

      const nextTasks = buildGatherTasks({
        professionName: action.payload.professionName,
        items: action.payload.items,
        queueStartsAt,
        createId: () => crypto.randomUUID(),
        activityLocation: action.payload.travel?.activityLocation,
      })

      state.items.push(...nextTasks)
    },
    craftQueued(state, action: PayloadAction<CraftQueuedPayload>) {
      const lastEndsAt = getTaskQueueEndsAt(state.items)
      const queueStartsAt =
        lastEndsAt === undefined ? action.payload.queuedAt : Math.max(lastEndsAt, action.payload.queuedAt)

      const nextTasks = buildCraftTasks({
        professionId: action.payload.professionId,
        professionName: action.payload.professionName,
        items: action.payload.items,
        queueStartsAt,
        createId: () => crypto.randomUUID(),
      })

      state.items.push(...nextTasks)
    },
    battleQueued(state, action: PayloadAction<BattleQueuedPayload>) {
      const lastEndsAt = getTaskQueueEndsAt(state.items)
      let cursor =
        lastEndsAt === undefined ? action.payload.queuedAt : Math.max(lastEndsAt, action.payload.queuedAt)
      const travelResult = appendTravelBeforeActivity(
        state.items,
        action.payload.travel,
        cursor,
        () => crypto.randomUUID(),
      )
      if (travelResult.travelBlocked) {
        return
      }
      cursor = travelResult.queueStartsAt
      let character: BattleCharacter = { ...action.payload.character }
      const activityLocation = action.payload.travel?.activityLocation
      const consumables = getBattleConsumableSimContext({
        character: action.payload.estimationCharacter,
        consumableLoadout: action.payload.consumableLoadout,
        inventorySlots: action.payload.inventorySlots,
        autoUseHpThresholdPercent: action.payload.autoUseHpThresholdPercent,
        autoUseResourceThresholdPercent: action.payload.autoUseResourceThresholdPercent,
      })

      const resurrectionDurationMs = getCombatResurrectionDurationMs(defaultGameConfig)

      for (const entry of action.payload.monsters) {
        if (entry.amount <= 0 || character.hp <= 0) {
          continue
        }

        const collectGoal = entry.collectUntil
          ? {
              itemId: entry.collectUntil.itemId,
              itemName: entry.collectUntil.itemName,
              amount: entry.collectUntil.amount,
              inventoryBaseline: entry.collectUntil.inventoryBaseline,
            }
          : undefined

        if (collectGoal) {
          const simulation = simulateBattleTask({
            id: crypto.randomUUID(),
            monsterId: entry.monsterId,
            monsterName: entry.monsterName,
            amount: entry.amount,
            character,
            monster: entry.monster,
            monsterExp: entry.monsterExp,
            lowGold: entry.lowGold,
            highGold: entry.highGold,
            itemDrops: entry.itemDrops,
            startedAt: cursor,
            nextRandom: () => Math.random(),
            collectUntil: {
              itemId: collectGoal.itemId,
              amount: collectGoal.amount,
            },
            consumables,
          })

          if (simulation.battlesCompleted <= 0) {
            character = simulation.characterAtEnd
            cursor = simulation.endedAt
            continue
          }

          const battleTask = createBattleTaskFromSimulation({
            simulation,
            segmentKillCount: simulation.amount,
            monster: entry.monster,
            expPerKill: entry.monsterExp,
            characterName: action.payload.characterName,
            characterTotalHp: action.payload.characterTotalHp,
            characterHpAtStart: character.hp,
            characterTotalResource: action.payload.characterTotalResource,
            characterResourceAtStart: character.resource ?? 0,
            activityLocation,
            collectGoal,
          })

          syncCombatTaskEstimateEpoch({
            task: battleTask,
            character: action.payload.estimationCharacter,
            skillLoadout: action.payload.skillLoadout,
            nowMs: action.payload.queuedAt,
            collectCollectedAmount: 0,
          })

          state.items.push(battleTask)
          character = simulation.characterAtEnd
          cursor = simulation.endedAt
          continue
        }

        const segments = buildBattleFarmQueueSegments({
          monsterId: entry.monsterId,
          monsterName: entry.monsterName,
          amount: entry.amount,
          monster: entry.monster,
          monsterExp: entry.monsterExp,
          lowGold: entry.lowGold,
          highGold: entry.highGold,
          itemDrops: entry.itemDrops,
          character,
          cursor,
          resurrectionDurationMs,
          consumables,
          nextRandom: () => Math.random(),
          createId: () => crypto.randomUUID(),
          characterName: action.payload.characterName,
          characterTotalHp: action.payload.characterTotalHp,
          characterTotalResource: action.payload.characterTotalResource,
          activityLocation,
        })

        for (const battleTask of segments.battleTasks) {
          syncCombatTaskEstimateEpoch({
            task: battleTask,
            character: action.payload.estimationCharacter,
            skillLoadout: action.payload.skillLoadout,
            nowMs: action.payload.queuedAt,
            collectCollectedAmount: 0,
          })
        }

        state.items.push(...segments.tasks)
        character = segments.character
        cursor = segments.cursor
      }

      state.combatProfileFingerprint = getBattleCombatProfileFingerprint(
        action.payload.estimationCharacter,
        action.payload.skillLoadout,
        {
          consumableLoadout: action.payload.consumableLoadout,
          autoUseHpThresholdPercent: action.payload.autoUseHpThresholdPercent,
          autoUseResourceThresholdPercent: action.payload.autoUseResourceThresholdPercent,
        },
      )
    },
    dungeonQueued(state, action: PayloadAction<DungeonQueuedPayload>) {
      const lastEndsAt = getTaskQueueEndsAt(state.items)
      let cursor =
        lastEndsAt === undefined
          ? action.payload.queuedAt
          : Math.max(lastEndsAt, action.payload.queuedAt)
      const travelResult = appendTravelBeforeActivity(
        state.items,
        action.payload.travel,
        cursor,
        () => crypto.randomUUID(),
      )
      if (travelResult.travelBlocked) {
        return
      }
      cursor = travelResult.queueStartsAt
      let character: BattleCharacter = { ...action.payload.character }
      const activityLocation = action.payload.travel?.activityLocation
      const consumables = getBattleConsumableSimContext({
        character: action.payload.estimationCharacter,
        consumableLoadout: action.payload.consumableLoadout,
        inventorySlots: action.payload.inventorySlots,
        autoUseHpThresholdPercent: action.payload.autoUseHpThresholdPercent,
        autoUseResourceThresholdPercent: action.payload.autoUseResourceThresholdPercent,
      })

      for (const entry of action.payload.dungeons) {
        if (entry.amount <= 0 || entry.sequence.length === 0 || character.hp <= 0) {
          continue
        }

        const simulation = simulateDungeonTask({
          id: crypto.randomUUID(),
          dungeonId: entry.dungeonId,
          dungeonName: entry.dungeonName,
          amount: entry.amount,
          sequence: entry.sequence,
          character,
          startedAt: cursor,
          nextRandom: () => Math.random(),
          consumables,
        })

        if (simulation.battlesCompleted <= 0) {
          character = simulation.characterAtEnd
          cursor = simulation.endedAt
          continue
        }

        const dungeonTask: DungeonTask = {
          kind: 'dungeon',
          id: simulation.id,
          dungeonId: simulation.dungeonId,
          dungeonName: simulation.dungeonName,
          amount: simulation.amount,
          sequence: simulation.sequence,
          grantedKills: 0,
          consumableInventoryEventCursor: -1,
          characterName: action.payload.characterName,
          characterTotalHp: action.payload.characterTotalHp,
          characterHpAtStart: character.hp,
          characterTotalResource: action.payload.characterTotalResource,
          characterResourceAtStart: character.resource ?? 0,
          startedAt: simulation.startedAt,
          endsAt: simulation.endedAt,
          events: simulation.events,
          outcome: simulation.outcome,
          drops: simulation.drops,
          dropsByKill: simulation.dropsByKill,
          activityLocation,
        }

        syncCombatTaskEstimateEpoch({
          task: dungeonTask,
          character: action.payload.estimationCharacter,
          skillLoadout: action.payload.skillLoadout,
          nowMs: action.payload.queuedAt,
        })

        state.items.push(dungeonTask)
        character = simulation.characterAtEnd
        cursor = simulation.endedAt
      }

      state.combatProfileFingerprint = getBattleCombatProfileFingerprint(
        action.payload.estimationCharacter,
        action.payload.skillLoadout,
        {
          consumableLoadout: action.payload.consumableLoadout,
          autoUseHpThresholdPercent: action.payload.autoUseHpThresholdPercent,
          autoUseResourceThresholdPercent: action.payload.autoUseResourceThresholdPercent,
        },
      )
    },
    bossQueued(state, action: PayloadAction<BossQueuedPayload>) {
      if (!isBossRespawnInterval(action.payload.respawnInterval) || action.payload.character.hp <= 0) {
        return
      }

      const alreadyQueued = state.items.some(
        (task) => task.kind === 'boss' && task.monsterId === action.payload.monsterId,
      )
      if (alreadyQueued) {
        return
      }

      const lastEndsAt = getTaskQueueEndsAt(state.items)
      let startedAt =
        lastEndsAt === undefined
          ? action.payload.queuedAt
          : Math.max(lastEndsAt, action.payload.queuedAt)

      const travelResult = appendTravelBeforeActivity(
        state.items,
        action.payload.travel,
        startedAt,
        () => crypto.randomUUID(),
      )
      if (travelResult.travelBlocked) {
        return
      }
      startedAt = travelResult.queueStartsAt

      const consumables = getBattleConsumableSimContext({
        character: action.payload.estimationCharacter,
        consumableLoadout: action.payload.consumableLoadout,
        inventorySlots: action.payload.inventorySlots,
        autoUseHpThresholdPercent: action.payload.autoUseHpThresholdPercent,
        autoUseResourceThresholdPercent: action.payload.autoUseResourceThresholdPercent,
      })

      const simulation = simulateBattleTask({
        id: crypto.randomUUID(),
        monsterId: action.payload.monsterId,
        monsterName: action.payload.monsterName,
        amount: 1,
        character: action.payload.character,
        monster: action.payload.monster,
        monsterExp: action.payload.monsterExp,
        lowGold: action.payload.lowGold,
        highGold: action.payload.highGold,
        itemDrops: action.payload.itemDrops,
        startedAt,
        nextRandom: () => Math.random(),
        consumables,
      })

      if (simulation.events.length === 0) {
        return
      }

      const bossTask: BossTask = {
        kind: 'boss',
        id: simulation.id,
        monsterId: simulation.monsterId,
        monsterName: simulation.monsterName,
        amount: 1,
        monsterMaxHp: action.payload.monster.hp,
        expPerKill: action.payload.monsterExp,
        respawnInterval: action.payload.respawnInterval,
        grantedKills: 0,
        consumableInventoryEventCursor: -1,
        characterName: action.payload.characterName,
        characterTotalHp: action.payload.characterTotalHp,
        characterHpAtStart: action.payload.character.hp,
        characterTotalResource: action.payload.characterTotalResource,
        characterResourceAtStart: action.payload.character.resource ?? 0,
        startedAt: simulation.startedAt,
        endsAt: simulation.endedAt,
        events: simulation.events,
        outcome: simulation.outcome,
        drops: simulation.drops,
        dropsByKill: simulation.dropsByKill,
        activityLocation: action.payload.travel?.activityLocation,
      }

      syncCombatTaskEstimateEpoch({
        task: bossTask,
        character: action.payload.estimationCharacter,
        skillLoadout: action.payload.skillLoadout,
        nowMs: action.payload.queuedAt,
      })

      state.items.push(bossTask)

      state.combatProfileFingerprint = getBattleCombatProfileFingerprint(
        action.payload.estimationCharacter,
        action.payload.skillLoadout,
        {
          consumableLoadout: action.payload.consumableLoadout,
          autoUseHpThresholdPercent: action.payload.autoUseHpThresholdPercent,
          autoUseResourceThresholdPercent: action.payload.autoUseResourceThresholdPercent,
        },
      )
    },
    completedTaskDismissed(state, action: PayloadAction<{ taskId: string }>) {
      state.items = state.items.filter((task) => task.id !== action.payload.taskId)
    },
  },
  extraReducers: (builder) => {
    builder.addCase(gatherUnitsCompleted, (state, action) => {
      const task = state.items.find((item) => item.id === action.payload.taskId)
      if (!task || task.kind !== 'gather' || action.payload.amount <= 0) {
        return
      }

      task.grantedAmount = Math.min(task.amount, task.grantedAmount + action.payload.amount)
    })
    builder.addCase(craftUnitsCompleted, (state, action) => {
      const task = state.items.find((item) => item.id === action.payload.taskId)
      if (!task || task.kind !== 'craft' || action.payload.amount <= 0) {
        return
      }

      task.grantedAmount = Math.min(task.amount, task.grantedAmount + action.payload.amount)
    })
    builder.addCase(battleKillsCompleted, (state, action) => {
      const task = state.items.find((item) => item.id === action.payload.taskId)
      if (!task || action.payload.killCount <= 0) {
        return
      }

      if (task.kind === 'battle' || task.kind === 'boss') {
        task.grantedKills = Math.min(task.amount, task.grantedKills + action.payload.killCount)
        return
      }

      if (task.kind === 'dungeon') {
        const totalFights = getDungeonTotalFights(task)
        task.grantedKills = Math.min(
          totalFights,
          task.grantedKills + action.payload.killCount,
        )
      }
    })
    builder.addCase(battleLootCollected, (state, action) => {
      state.items = state.items.filter((task) => task.id !== action.payload.taskId)
    })
    builder.addCase(travelArrived, (state, action) => {
      const task = state.items.find((item) => item.id === action.payload.taskId)
      if (!task || task.kind !== 'travel' || task.grantedArrival) {
        return
      }

      task.grantedArrival = true
    })
    builder.addCase(consumableInventorySynced, (state, action) => {
      const task = state.items.find((item) => item.id === action.payload.taskId)
      if (!task || (task.kind !== 'battle' && task.kind !== 'boss' && task.kind !== 'dungeon')) {
        return
      }

      task.consumableInventoryEventCursor = action.payload.newEventCursor
    })
    builder.addCase(taskCancellationApplied, (state, action) => {
      state.items = action.payload.items
      rescheduleQueueFromIndex({
        items: state.items,
        fromIndex: action.payload.rescheduleFromIndex,
        queueResumeAt: action.payload.cancelledAt,
        character: action.payload.character,
        skillLoadout: action.payload.skillLoadout,
        consumableLoadout: action.payload.consumableLoadout,
        autoUseHpThresholdPercent: action.payload.autoUseHpThresholdPercent,
        autoUseResourceThresholdPercent: action.payload.autoUseResourceThresholdPercent,
        inventorySlots: action.payload.inventorySlots,
        nowMs: action.payload.cancelledAt,
      })
    })
    builder.addCase(combatTasksReconciled, (state, action) => {
      state.items = action.payload.items
      state.combatProfileFingerprint = action.payload.combatProfileFingerprint
    })
  },
})

export const {
  gatherQueued,
  craftQueued,
  battleQueued,
  dungeonQueued,
  bossQueued,
  completedTaskDismissed,
} = tasksSlice.actions

export const selectTasks = (state: { tasks: TasksState }) => state.tasks.items
export const selectTaskById = (state: { tasks: TasksState }, taskId: string) =>
  state.tasks.items.find((task) => task.id === taskId)

export default tasksSlice.reducer
