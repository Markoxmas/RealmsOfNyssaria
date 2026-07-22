import { createAction } from '@reduxjs/toolkit'

/** Fired when gather task units finish and should be placed into inventory. */
export const gatherUnitsCompleted = createAction<{
  taskId: string
  itemId: string
  amount: number
}>('tasks/gatherUnitsCompleted')
