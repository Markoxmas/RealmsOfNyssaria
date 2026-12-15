import { createAction } from '@reduxjs/toolkit'
import type { TaskItem } from '@/types/tasks/taskItem'

export const combatTasksReconciled = createAction<{
  items: TaskItem[]
  combatProfileFingerprint: string
}>('tasks/combatTasksReconciled')