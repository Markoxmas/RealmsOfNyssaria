import { createAction } from '@reduxjs/toolkit'

export const consumableInventorySynced = createAction<{
  taskId: string
  newEventCursor: number
  usesByItemId: Record<string, number>
}>('tasks/consumableInventorySynced')