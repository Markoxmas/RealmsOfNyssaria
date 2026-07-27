import { createAction } from '@reduxjs/toolkit'

export const questAccepted = createAction<{ questId: string }>('quests/questAccepted')
