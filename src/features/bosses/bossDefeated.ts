import { createAction } from '@reduxjs/toolkit'

export const bossDefeated = createAction<{
  bossId: string
  defeatedAt: number
  respawnSeconds: number
}>('bosses/bossDefeated')
