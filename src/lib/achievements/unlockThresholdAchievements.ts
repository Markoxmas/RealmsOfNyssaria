import type { Achievement } from '@/types/achievements/achievement'
import type { AchievementsState } from '@/types/achievements/achievementsState'

/** Unlocks achievements whose threshold is met and not yet unlocked. */
export function unlockThresholdAchievements(
  state: AchievementsState,
  achievements: Achievement[],
  getCurrentValue: (achievement: Achievement) => number | null,
  unlockedAtMs: number,
): string[] {
  const newlyUnlockedAchievementIds: string[] = []

  for (const achievement of achievements) {
    if (state.unlockedAtByAchievementId[achievement.id] !== undefined) {
      continue
    }

    const currentValue = getCurrentValue(achievement)
    if (currentValue === null) {
      continue
    }

    const target = getThresholdTarget(achievement)
    if (target === null) {
      continue
    }

    if (currentValue >= target) {
      state.unlockedAtByAchievementId[achievement.id] = unlockedAtMs
      newlyUnlockedAchievementIds.push(achievement.id)
    }
  }

  return newlyUnlockedAchievementIds
}

function getThresholdTarget(achievement: Achievement): number | null {
  if (achievement.criteria.kind === 'monsterKills' || achievement.criteria.kind === 'itemsObtained') {
    return achievement.criteria.target
  }

  return null
}