import { createAction } from '@reduxjs/toolkit'
import type { BossRespawnInterval } from '@/types/bosses/bossRespawnInterval'

export const bossDefeated = createAction<{
  bossId: string
  fightStartedAtMs: number
  respawnInterval: BossRespawnInterval
}>('bosses/bossDefeated')