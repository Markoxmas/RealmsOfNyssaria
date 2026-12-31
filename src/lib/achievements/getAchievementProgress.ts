import type { Achievement } from '@/types/achievements/achievement'
import type { AchievementProgress } from '@/types/achievements/achievementProgress'
import type { AchievementsState } from '@/types/achievements/achievementsState'

export function getAchievementProgress(
  achievement: Achievement,
  achievementsState: AchievementsState,
): AchievementProgress {
  if (achievement.criteria.kind !== 'monsterKills') {
    return {
      current: 0,
      target: 1,
      isUnlocked: false,
    }
  }

  const { monsterId, target } = achievement.criteria
  const killCount = achievementsState.monsterKillCountsByMonsterId[monsterId] ?? 0
  const unlockedAtMs = achievementsState.unlockedAtByAchievementId[achievement.id]
  const isUnlocked = unlockedAtMs !== undefined

  return {
    current: Math.min(killCount, target),
    target,
    isUnlocked,
    unlockedAtMs,
  }
}