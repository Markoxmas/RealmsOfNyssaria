import { getAchievementRequirementProgress } from '@/lib/achievements/getAchievementRequirementProgress'
import { createEmptyAchievementProgressContext } from '@/lib/achievements/createEmptyAchievementProgressContext'
import type { Achievement } from '@/types/achievements/achievement'
import type { AchievementProgress } from '@/types/achievements/achievementProgress'
import type { AchievementProgressContext } from '@/types/achievements/achievementProgressContext'
import type { AchievementsState } from '@/types/achievements/achievementsState'

export function getAchievementProgress(
  achievement: Achievement,
  achievementsState: AchievementsState,
  context: AchievementProgressContext = createEmptyAchievementProgressContext(),
): AchievementProgress {
  const { displayCurrent, displayTarget, isUnlocked } = getAchievementRequirementProgress(
    achievement,
    achievementsState,
    context,
  )
  const unlockedAtMs = achievementsState.unlockedAtByAchievementId[achievement.id]

  return {
    current: displayCurrent,
    target: displayTarget,
    isUnlocked: isUnlocked || unlockedAtMs !== undefined,
    unlockedAtMs,
  }
}