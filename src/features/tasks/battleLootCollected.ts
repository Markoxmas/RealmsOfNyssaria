import { createAction } from '@reduxjs/toolkit'

/** Fired when the player claims loot from a completed battle task. */
export const battleLootCollected = createAction<{
  taskId: string
  gold: number
}>('tasks/battleLootCollected')
