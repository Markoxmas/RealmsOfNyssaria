import { createAction } from '@reduxjs/toolkit'
import type { BattleItemDrop } from '@/types/tasks/battleItemDrop'

/** Fired when battle kills complete and should grant experience / quest drops. */
export const battleKillsCompleted = createAction<{
  taskId: string
  monsterId: string
  killCount: number
  expAmount: number
  questItems: BattleItemDrop[]
  grantedAtMs: number
}>('tasks/battleKillsCompleted')
