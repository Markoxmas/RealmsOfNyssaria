import { createSlice, type PayloadAction } from '@reduxjs/toolkit'
import { buildGatherTasks, type GatherQueueItem } from '@/lib/tasks/buildGatherTasks'
import type { GatherTask } from '@/types/tasks/gatherTask'

type TasksState = {
  items: GatherTask[]
}

type GatherQueuedPayload = {
  professionName: string
  items: GatherQueueItem[]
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
  },
})

export const { gatherQueued } = tasksSlice.actions

export const selectTasks = (state: { tasks: TasksState }) => state.tasks.items

export default tasksSlice.reducer
