import { createAction } from '@reduxjs/toolkit'
import type { Character } from '@/types/character/character'

export const taskCancelled = createAction<{
  taskId: string
  cancelledAt: number
  character: Character
}>('tasks/taskCancelled')