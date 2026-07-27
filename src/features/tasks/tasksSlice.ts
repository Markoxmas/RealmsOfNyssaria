import { createSlice, type PayloadAction } from '@reduxjs/toolkit'
import { battleKillsCompleted } from '@/features/tasks/battleKillsCompleted'
import { battleLootCollected } from '@/features/tasks/battleLootCollected'
import { craftUnitsCompleted } from '@/features/tasks/craftUnitsCompleted'
import { gatherUnitsCompleted } from '@/features/tasks/gatherUnitsCompleted'
import { simulateBattleTask } from '@/lib/battle/simulateBattleTask'
import { buildCraftTasks, type CraftQueueItem } from '@/lib/tasks/buildCraftTasks'
import { buildGatherTasks, type GatherQueueItem } from '@/lib/tasks/buildGatherTasks'
import { getTaskQueueEndsAt } from '@/lib/tasks/getTaskQueueEndsAt'
import type { BattleCharacter } from '@/types/battle/battleCharacter'
import type { BattleCombatant } from '@/types/battle/battleCombatant'
import type { BattleTask } from '@/types/tasks/battleTask'
import type { MonsterItemDrop } from '@/types/monsters/monsterItemDrop'
import type { TaskItem } from '@/types/tasks/taskItem'

type TasksState = {
  items: TaskItem[]
}

type GatherQueuedPayload = {
  professionName: string
  items: GatherQueueItem[]
  queuedAt: number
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
  character: BattleCharacter
  monsters: BattleQueueMonster[]
  queuedAt: number
}

const initialState: TasksState = {
  items: [],
}

const tasksSlice = createSlice({
  name: 'tasks',
  initialState,
  reducers: {
    gatherQueued(state, action: PayloadAction<GatherQueuedPayload>) {
      const lastEndsAt = getTaskQueueEndsAt(state.items)
      const queueStartsAt =
        lastEndsAt === undefined ? action.payload.queuedAt : Math.max(lastEndsAt, action.payload.queuedAt)

      const nextTasks = buildGatherTasks({
        professionName: action.payload.professionName,
        items: action.payload.items,
        queueStartsAt,
        createId: () => crypto.randomUUID(),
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
      let character: BattleCharacter = { ...action.payload.character }

      for (const entry of action.payload.monsters) {
        if (entry.amount <= 0 || character.hp <= 0) {
          continue
        }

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
          collectUntil: entry.collectUntil
            ? {
                itemId: entry.collectUntil.itemId,
                amount: entry.collectUntil.amount,
              }
            : undefined,
        })

        if (simulation.battlesCompleted <= 0) {
          character = simulation.characterAtEnd
          cursor = simulation.endedAt
          continue
        }

        const battleTask: BattleTask = {
          kind: 'battle',
          id: simulation.id,
          monsterId: simulation.monsterId,
          monsterName: simulation.monsterName,
          amount: simulation.amount,
          monsterMaxHp: entry.monster.hp,
          expPerKill: entry.monsterExp,
          grantedKills: 0,
          characterName: action.payload.characterName,
          characterTotalHp: action.payload.characterTotalHp,
          characterHpAtStart: character.hp,
          startedAt: simulation.startedAt,
          endsAt: simulation.endedAt,
          events: simulation.events,
          outcome: simulation.outcome,
          drops: simulation.drops,
          dropsByKill: simulation.dropsByKill,
          collectGoal: entry.collectUntil
            ? {
                itemId: entry.collectUntil.itemId,
                itemName: entry.collectUntil.itemName,
                amount: entry.collectUntil.amount,
                inventoryBaseline: entry.collectUntil.inventoryBaseline,
              }
            : undefined,
        }

        state.items.push(battleTask)
        character = simulation.characterAtEnd
        cursor = simulation.endedAt
      }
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
      if (!task || task.kind !== 'battle' || action.payload.killCount <= 0) {
        return
      }

      task.grantedKills = Math.min(task.amount, task.grantedKills + action.payload.killCount)
    })
    builder.addCase(battleLootCollected, (state, action) => {
      state.items = state.items.filter((task) => task.id !== action.payload.taskId)
    })
  },
})

export const { gatherQueued, craftQueued, battleQueued, completedTaskDismissed } =
  tasksSlice.actions

export const selectTasks = (state: { tasks: TasksState }) => state.tasks.items
export const selectTaskById = (state: { tasks: TasksState }, taskId: string) =>
  state.tasks.items.find((task) => task.id === taskId)

export default tasksSlice.reducer
