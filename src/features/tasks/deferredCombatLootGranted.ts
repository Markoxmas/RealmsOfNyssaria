import { createAction } from '@reduxjs/toolkit'
import type { BattleItemDrop } from '@/types/tasks/battleItemDrop'

/** Grants deferred combat loot on cancel without removing the task (cancellation handles removal). */
export const deferredCombatLootGranted = createAction<{
  gold: number
  items: BattleItemDrop[]
}>('tasks/deferredCombatLootGranted')