import { createSlice, type PayloadAction } from '@reduxjs/toolkit'
import { simulateBattleTask } from '@/lib/battle/simulateBattleTask'
import { buildGatherTasks, type GatherQueueItem } from '@/lib/tasks/buildGatherTasks'
import type { BattleCombatant } from '@/types/battle/battleCombatant'
import type { BattleTaskSimulation } from '@/types/battle/battleTaskSimulation'
import type { GatherTask } from '@/types/tasks/gatherTask'

type TasksState = {
  items: GatherTask[]
  /** Latest battle simulations for inspection / upcoming battle UI. */
  battleSimulations: BattleTaskSimulation[]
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
}

type BattleQueuedPayload = {
  character: BattleCombatant
  monsters: BattleQueueMonster[]
  queuedAt: number
}

const initialState: TasksState = {
  items: [],
  battleSimulations: [],
}

const tasksSlice = createSlice({
  name: 'tasks',
  initialState,
  reducers: {
    gatherQueued(state, action: PayloadAction<GatherQueuedPayload>) {
      const lastEndsAt =
        state.items.length > 0 ? state.items[state.items.length - 1].endsAt : undefined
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
      let cursor = action.payload.queuedAt
      let characterHp = action.payload.character.hp
      const simulations: BattleTaskSimulation[] = []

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
          },
          monster: entry.monster,
          startedAt: cursor,
          nextRandom: () => Math.random(),
        })

        simulations.push(simulation)
        characterHp = simulation.characterHpAtEnd
        cursor = simulation.endedAt
      }

      state.battleSimulations = simulations
    },
  },
})

export const { gatherQueued, battleQueued } = tasksSlice.actions

export const selectTasks = (state: { tasks: TasksState }) => state.tasks.items
export const selectBattleSimulations = (state: { tasks: TasksState }) =>
  state.tasks.battleSimulations

export default tasksSlice.reducer
