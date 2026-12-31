import type { Achievement } from '@/types/achievements/achievement'
import type { AchievementsState } from '@/types/achievements/achievementsState'

/** Increments lifetime monster kills and unlocks any achievements that newly meet criteria. */
export function applyMonsterKillCountsToAchievements(
  state: AchievementsState,
  achievements: Achievement[],
  monsterId: string,
  killCount: number,
  unlockedAtMs: number,
): string[] {
  if (killCount <= 0) {
    return []
  }

  const newlyUnlockedAchievementIds: string[] = []
  const previous = state.monsterKillCountsByMonsterId[monsterId] ?? 0
  state.monsterKillCountsByMonsterId[monsterId] = previous + killCount
  const totalKills = state.monsterKillCountsByMonsterId[monsterId] ?? 0

  for (const achievement of achievements) {
    if (achievement.criteria.kind !== 'monsterKills') {
      continue
    }

    if (achievement.criteria.monsterId !== monsterId) {
      continue
    }

    if (state.unlockedAtByAchievementId[achievement.id] !== undefined) {
      continue
    }

    if (totalKills >= achievement.criteria.target) {
      state.unlockedAtByAchievementId[achievement.id] = unlockedAtMs
      newlyUnlockedAchievementIds.push(achievement.id)
    }
  }

  return newlyUnlockedAchievementIds
}