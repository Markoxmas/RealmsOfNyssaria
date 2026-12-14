import { createAction } from '@reduxjs/toolkit'
import type { CharacterMapLocation } from '@/types/character/characterMapLocation'

export const characterMapLocationUpdated = createAction<CharacterMapLocation>(
  'character/characterMapLocationUpdated',
)