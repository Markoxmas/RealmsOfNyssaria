import { createAction } from '@reduxjs/toolkit'

export type AchievementItemObtainGain = {
  itemId: string
  amount: number
}

/** Fired when items enter the player inventory from gameplay (lifetime obtain tracking). */
export const achievementItemsObtained = createAction<{
  gains: AchievementItemObtainGain[]
  obtainedAtMs: number
}>('achievements/itemsObtained')