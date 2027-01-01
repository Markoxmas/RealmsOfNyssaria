import { createAction } from '@reduxjs/toolkit'
import type { CraftStack } from '@/types/professions/craftStack'

/** Fired when craft units finish: consume materials, grant outputs + profession exp. */
export const craftUnitsCompleted = createAction<{
  taskId: string
  craftId: string
  professionId: string
  amount: number
  exp: number
  materials: CraftStack[]
  outputs: CraftStack[]
}>('tasks/craftUnitsCompleted')
