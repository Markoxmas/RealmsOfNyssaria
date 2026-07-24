import { createAction } from '@reduxjs/toolkit'

/** Fired when battle kills complete and should grant experience (including offline catch-up). */
export const battleKillsCompleted = createAction<{
  taskId: string
  killCount: number
  expAmount: number
}>('tasks/battleKillsCompleted')
