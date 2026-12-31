import type { AchievementUnlockToast } from '@/types/achievements/achievementUnlockToast'
import type { AchievementsState } from '@/types/achievements/achievementsState'

export type AchievementsSliceState = AchievementsState & {
  pendingUnlockToasts: AchievementUnlockToast[]
}