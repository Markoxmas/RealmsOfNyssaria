import { getAchievementProgress } from '@/lib/achievements/getAchievementProgress'
import type { Achievement } from '@/types/achievements/achievement'
import type { AchievementProgressContext } from '@/types/achievements/achievementProgressContext'
import type { AchievementsState } from '@/types/achievements/achievementsState'

export function getAchievementCompletionCounts(
  achievements: Achievement[],
  achievementsState: AchievementsState,
  context?: AchievementProgressContext,
): { unlockedCount: number; totalCount: number } {
  const totalCount = achievements.length
  let unlockedCount = 0

  for (const achievement of achievements) {
    if (getAchievementProgress(achievement, achievementsState, context).isUnlocked) {
      unlockedCount += 1
    }
  }

  return { unlockedCount, totalCount }
}