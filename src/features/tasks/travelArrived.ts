import { createAction } from '@reduxjs/toolkit'
import type { CharacterMapLocation } from '@/types/character/characterMapLocation'

export const travelArrived = createAction<{
  taskId: string
  mapLocation: CharacterMapLocation
}>('tasks/travelArrived')