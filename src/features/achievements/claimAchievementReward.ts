import type { AppThunk } from '@/app/store'
import { defaultAchievementsById } from '@/config/default/loaders/achievements'
import { achievementRewardClaimed } from '@/features/achievements/achievementRewardClaimed'
import { selectAchievementsState } from '@/features/achievements/achievementsSlice'
import { inventoryItemsAdded } from '@/features/inventory/inventorySlice'

export function claimAchievementReward(achievementId: string): AppThunk<boolean> {
  return (dispatch, getState) => {
    const achievement = defaultAchievementsById[achievementId]
    const rewardItem = achievement?.rewardItem
    if (!rewardItem) {
      return false
    }

    const achievements = selectAchievementsState(getState())
    if (!achievements.unlockedAtByAchievementId[achievementId]) {
      return false
    }
    if (achievements.rewardsClaimedAtByAchievementId[achievementId]) {
      return false
    }

    const claimedAtMs = Date.now()
    dispatch(
      achievementRewardClaimed({
        achievementId,
        itemId: rewardItem.id,
        amount: rewardItem.amount,
        claimedAtMs,
      }),
    )
    dispatch(inventoryItemsAdded({ itemId: rewardItem.id, amount: rewardItem.amount }))
    return true
  }
}