import { createSlice, type PayloadAction } from '@reduxjs/toolkit'
import { battleLootCollected } from '@/features/tasks/battleLootCollected'
import { gatherUnitsCompleted } from '@/features/tasks/gatherUnitsCompleted'
import { simulateBattleTask } from '@/lib/battle/simulateBattleTask'
import { buildGatherTasks, type GatherQueueItem } from '@/lib/tasks/buildGatherTasks'
import { getTaskQueueEndsAt } from '@/lib/tasks/getTaskQueueEndsAt'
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

export type BattleQueueMonster = {
  monsterId: string
  monsterName: string
  amount: number
  monster: BattleCombatant
  lowGold: number
  highGold: number
  itemDrops: MonsterItemDrop[]
}

type BattleQueuedPayload = {
  characterName: string
  characterTotalHp: number
  character: BattleCombatant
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
    battleQueued(state, action: PayloadAction<BattleQueuedPayload>) {
      const lastEndsAt = getTaskQueueEndsAt(state.items)
      let cursor =
        lastEndsAt === undefined ? action.payload.queuedAt : Math.max(lastEndsAt, action.payload.queuedAt)
      let characterHp = action.payload.character.hp
      let characterShield = action.payload.character.shield

      for (const entry of action.payload.monsters) {
        if (entry.amount <= 0 || characterHp <= 0) {
          continue
        }

        const simulation = simulateBattleTask({
          id: crypto.randomUUID(),
          monsterId: entry.monsterId,
          monsterName: entry.monsterName,
          amount: entry.amount,
          character: {
            ...action.payload.character,
            hp: characterHp,
            shield: characterShield,
          },
          monster: entry.monster,
          lowGold: entry.lowGold,
          highGold: entry.highGold,
          itemDrops: entry.itemDrops,
          startedAt: cursor,
          nextRandom: () => Math.random(),
        })

        const battleTask: BattleTask = {
          kind: 'battle',
          id: simulation.id,
          monsterId: simulation.monsterId,
          monsterName: simulation.monsterName,
          amount: simulation.amount,
          monsterMaxHp: entry.monster.hp,
          characterName: action.payload.characterName,
          characterTotalHp: action.payload.characterTotalHp,
          characterHpAtStart: characterHp,
          startedAt: simulation.startedAt,
          endsAt: simulation.endedAt,
          events: simulation.events,
          outcome: simulation.outcome,
          drops: simulation.drops,
        }

        state.items.push(battleTask)
        characterHp = simulation.characterHpAtEnd
        characterShield = simulation.characterShieldAtEnd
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
    builder.addCase(battleLootCollected, (state, action) => {
      state.items = state.items.filter((task) => task.id !== action.payload.taskId)
    })
  },
})

export const { gatherQueued, battleQueued, completedTaskDismissed } = tasksSlice.actions

export const selectTasks = (state: { tasks: TasksState }) => state.tasks.items
export const selectTaskById = (state: { tasks: TasksState }, taskId: string) =>
  state.tasks.items.find((task) => task.id === taskId)

export default tasksSlice.reducer
