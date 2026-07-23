import { createAction } from '@reduxjs/toolkit'
import type { BattleItemDrop } from '@/types/tasks/battleItemDrop'

/** Fired when the player claims loot from a completed battle task. */
export const battleLootCollected = createAction<{
  taskId: string
  gold: number
  items: BattleItemDrop[]
}>('tasks/battleLootCollected')
