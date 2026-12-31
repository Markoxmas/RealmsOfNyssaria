import type { Achievement } from '@/types/achievements/achievement'
import type { AchievementProgress } from '@/types/achievements/achievementProgress'
import type { AchievementsState } from '@/types/achievements/achievementsState'

export function getAchievementProgress(
  achievement: Achievement,
  achievementsState: AchievementsState,
): AchievementProgress {
  const unlockedAtMs = achievementsState.unlockedAtByAchievementId[achievement.id]
  const isUnlocked = unlockedAtMs !== undefined

  if (achievement.criteria.kind === 'monsterKills') {
    const { monsterId, target } = achievement.criteria
    const killCount = achievementsState.monsterKillCountsByMonsterId[monsterId] ?? 0

    return {
      current: Math.min(killCount, target),
      target,
      isUnlocked,
      unlockedAtMs,
    }
  }

  if (achievement.criteria.kind === 'itemsObtained') {
    const { itemId, target } = achievement.criteria
    const obtainCount = achievementsState.itemObtainCountsByItemId[itemId] ?? 0

    return {
      current: Math.min(obtainCount, target),
      target,
      isUnlocked,
      unlockedAtMs,
    }
  }

  return {
    current: 0,
    target: 1,
    isUnlocked: false,
  }
}