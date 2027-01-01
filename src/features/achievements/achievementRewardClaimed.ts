import { createAction } from '@reduxjs/toolkit'

export const achievementRewardClaimed = createAction<{
  achievementId: string
  itemId: string
  amount: number
  claimedAtMs: number
}>('achievements/achievementRewardClaimed')