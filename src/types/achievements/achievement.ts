import type { AchievementCriteria } from '@/types/achievements/achievementCriteria'
import type { AchievementItemReward } from '@/types/achievements/achievementItemReward'

export type Achievement = {
  id: string
  name: string
  description: string
  category: string
  criteria: AchievementCriteria
  /** Optional item grant claimed manually on the Achievements tab after unlock. */
  rewardItem?: AchievementItemReward
}