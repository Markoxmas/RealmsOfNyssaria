import { createSlice, type PayloadAction } from '@reduxjs/toolkit'
import { defaultAchievementsConfig } from '@/config/default/loaders/achievements'
import { achievementItemsObtained } from '@/features/achievements/achievementItemsObtained'
import { applyItemObtainCountsToAchievements } from '@/lib/achievements/applyItemObtainCountsToAchievements'
import { applyMonsterKillCountsToAchievements } from '@/lib/achievements/applyMonsterKillCountsToAchievements'
import { appendAchievementUnlockToasts } from '@/lib/achievements/appendAchievementUnlockToasts'
import { createInitialAchievementsSliceState } from '@/lib/achievements/createInitialAchievementsState'
import { battleKillsCompleted } from '@/features/tasks/battleKillsCompleted'
import type { AchievementsSliceState } from '@/types/achievements/achievementsSliceState'
import type { AchievementsState } from '@/types/achievements/achievementsState'

const initialState: AchievementsSliceState = createInitialAchievementsSliceState()

const achievementsSlice = createSlice({
  name: 'achievements',
  initialState,
  reducers: {
    achievementUnlockToastDismissed(state, action: PayloadAction<{ toastId: string }>) {
      state.pendingUnlockToasts = state.pendingUnlockToasts.filter(
        (toast) => toast.toastId !== action.payload.toastId,
      )
    },
  },
  extraReducers: (builder) => {
    builder.addCase(battleKillsCompleted, (state, action) => {
      const newlyUnlockedAchievementIds = applyMonsterKillCountsToAchievements(
        state,
        defaultAchievementsConfig.achievements,
        action.payload.monsterId,
        action.payload.killCount,
        action.payload.grantedAtMs,
      )

      appendAchievementUnlockToasts(
        state,
        newlyUnlockedAchievementIds,
        action.payload.grantedAtMs,
      )
    })
    builder.addCase(achievementItemsObtained, (state, action) => {
      const newlyUnlockedAchievementIds = applyItemObtainCountsToAchievements(
        state,
        defaultAchievementsConfig.achievements,
        action.payload.gains,
        action.payload.obtainedAtMs,
      )

      appendAchievementUnlockToasts(state, newlyUnlockedAchievementIds, action.payload.obtainedAtMs)
    })
  },
})

export const { achievementUnlockToastDismissed } = achievementsSlice.actions

export const selectAchievementsState = (state: {
  achievements: AchievementsSliceState
}): AchievementsState => state.achievements

export const selectPendingAchievementUnlockToasts = (state: {
  achievements: AchievementsSliceState
}) => state.achievements.pendingUnlockToasts

export default achievementsSlice.reducer