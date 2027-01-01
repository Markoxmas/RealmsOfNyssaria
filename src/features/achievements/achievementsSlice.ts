import { createSlice, type PayloadAction } from '@reduxjs/toolkit'
import { defaultAchievementsById, defaultAchievementsConfig } from '@/config/default/loaders/achievements'
import { achievementRewardClaimed } from '@/features/achievements/achievementRewardClaimed'
import { achievementItemsObtained } from '@/features/achievements/achievementItemsObtained'
import { achievementSnapshotProgressSynced } from '@/features/achievements/achievementSnapshotProgressSynced'
import { applyItemObtainCountsToAchievements } from '@/lib/achievements/applyItemObtainCountsToAchievements'
import { applyMonsterKillCountsToAchievements } from '@/lib/achievements/applyMonsterKillCountsToAchievements'
import { applyProfessionCraftUnitsToAchievements } from '@/lib/achievements/applyProfessionCraftUnitsToAchievements'
import { applyProfessionGatherUnitsToAchievements } from '@/lib/achievements/applyProfessionGatherUnitsToAchievements'
import { applySnapshotProgressToAchievements } from '@/lib/achievements/applySnapshotProgressToAchievements'
import { appendAchievementUnlockToasts } from '@/lib/achievements/appendAchievementUnlockToasts'
import { createInitialAchievementsSliceState } from '@/lib/achievements/createInitialAchievementsState'
import { battleKillsCompleted } from '@/features/tasks/battleKillsCompleted'
import { craftUnitsCompleted } from '@/features/tasks/craftUnitsCompleted'
import { gatherUnitsCompleted } from '@/features/tasks/gatherUnitsCompleted'
import type { AchievementsSliceState } from '@/types/achievements/achievementsSliceState'
import type { AchievementsState } from '@/types/achievements/achievementsState'

const initialState: AchievementsSliceState = createInitialAchievementsSliceState()

function appendUnlockToastsForIds(
  state: AchievementsSliceState,
  newlyUnlockedAchievementIds: string[],
  unlockedAtMs: number,
): void {
  appendAchievementUnlockToasts(state, newlyUnlockedAchievementIds, unlockedAtMs)
}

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

      appendUnlockToastsForIds(state, newlyUnlockedAchievementIds, action.payload.grantedAtMs)
    })
    builder.addCase(achievementItemsObtained, (state, action) => {
      const newlyUnlockedAchievementIds = applyItemObtainCountsToAchievements(
        state,
        defaultAchievementsConfig.achievements,
        action.payload.gains,
        action.payload.obtainedAtMs,
      )

      appendUnlockToastsForIds(state, newlyUnlockedAchievementIds, action.payload.obtainedAtMs)
    })
    builder.addCase(gatherUnitsCompleted, (state, action) => {
      const grantedAtMs = Date.now()
      const newlyUnlockedAchievementIds = applyProfessionGatherUnitsToAchievements(
        state,
        defaultAchievementsConfig.achievements,
        action.payload.itemId,
        action.payload.amount,
        grantedAtMs,
      )

      appendUnlockToastsForIds(state, newlyUnlockedAchievementIds, grantedAtMs)
    })
    builder.addCase(craftUnitsCompleted, (state, action) => {
      const grantedAtMs = Date.now()
      const newlyUnlockedAchievementIds = applyProfessionCraftUnitsToAchievements(
        state,
        defaultAchievementsConfig.achievements,
        action.payload.professionId,
        action.payload.amount,
        grantedAtMs,
      )

      appendUnlockToastsForIds(state, newlyUnlockedAchievementIds, grantedAtMs)
    })
    builder.addCase(achievementSnapshotProgressSynced, (state, action) => {
      const newlyUnlockedAchievementIds = applySnapshotProgressToAchievements(
        state,
        defaultAchievementsConfig.achievements,
        action.payload.professionLevelsById,
        action.payload.completedQuestIds,
        action.payload.ownedPetIds,
        action.payload.ownedMountIds,
        action.payload.syncedAtMs,
      )

      appendUnlockToastsForIds(state, newlyUnlockedAchievementIds, action.payload.syncedAtMs)
    })
    builder.addCase(achievementRewardClaimed, (state, action) => {
      const { achievementId, itemId, amount, claimedAtMs } = action.payload
      if (state.rewardsClaimedAtByAchievementId[achievementId] !== undefined) {
        return
      }
      if (state.unlockedAtByAchievementId[achievementId] === undefined) {
        return
      }

      const rewardItem = defaultAchievementsById[achievementId]?.rewardItem
      if (!rewardItem || rewardItem.id !== itemId || rewardItem.amount !== amount) {
        return
      }

      state.rewardsClaimedAtByAchievementId[achievementId] = claimedAtMs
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