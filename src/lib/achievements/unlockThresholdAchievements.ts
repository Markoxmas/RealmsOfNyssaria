import { getAchievementRequirementProgress } from '@/lib/achievements/getAchievementRequirementProgress'
import type { Achievement } from '@/types/achievements/achievement'
import type { AchievementProgressContext } from '@/types/achievements/achievementProgressContext'
import type { AchievementCriteria } from '@/types/achievements/achievementCriteria'
import type { AchievementsState } from '@/types/achievements/achievementsState'

/** Unlocks achievements whose requirements are fully met and not yet unlocked. */
export function unlockThresholdAchievements(
  state: AchievementsState,
  achievements: Achievement[],
  context: AchievementProgressContext,
  unlockedAtMs: number,
  criteriaKinds?: ReadonlySet<AchievementCriteria['kind']>,
): string[] {
  const newlyUnlockedAchievementIds: string[] = []

  for (const achievement of achievements) {
    if (criteriaKinds && !criteriaKinds.has(achievement.criteria.kind)) {
      continue
    }

    if (state.unlockedAtByAchievementId[achievement.id] !== undefined) {
      continue
    }

    const progress = getAchievementRequirementProgress(achievement, state, context)
    if (!progress.isUnlocked) {
      continue
    }

    state.unlockedAtByAchievementId[achievement.id] = unlockedAtMs
    newlyUnlockedAchievementIds.push(achievement.id)
  }

  return newlyUnlockedAchievementIds
}