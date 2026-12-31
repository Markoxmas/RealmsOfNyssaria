import { createSlice, type PayloadAction } from '@reduxjs/toolkit'
import { defaultAchievementsConfig } from '@/config/default/loaders/achievements'
import { applyMonsterKillCountsToAchievements } from '@/lib/achievements/applyMonsterKillCountsToAchievements'
import { createAchievementUnlockToasts } from '@/lib/achievements/createAchievementUnlockToasts'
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

      if (newlyUnlockedAchievementIds.length === 0) {
        return
      }

      const toasts = createAchievementUnlockToasts(
        newlyUnlockedAchievementIds,
        action.payload.grantedAtMs,
      )
      state.pendingUnlockToasts.push(...toasts)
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