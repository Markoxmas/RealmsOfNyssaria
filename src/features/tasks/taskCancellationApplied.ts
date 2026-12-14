import { createAction } from '@reduxjs/toolkit'
import type { Character } from '@/types/character/character'
import type { TaskItem } from '@/types/tasks/taskItem'

export const taskCancellationApplied = createAction<{
  items: TaskItem[]
  cancelledAt: number
  character: Character
  rescheduleFromIndex: number
}>('tasks/taskCancellationApplied')