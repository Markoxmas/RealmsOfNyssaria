import { createAction } from '@reduxjs/toolkit'
import type { Character } from '@/types/character/character'
import type { SkillLoadout } from '@/types/skills/skillLoadout'
import type { TaskItem } from '@/types/tasks/taskItem'

export const taskCancellationApplied = createAction<{
  items: TaskItem[]
  cancelledAt: number
  character: Character
  skillLoadout: SkillLoadout
  rescheduleFromIndex: number
}>('tasks/taskCancellationApplied')