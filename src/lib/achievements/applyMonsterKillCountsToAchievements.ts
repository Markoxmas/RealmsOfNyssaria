import { createEmptyAchievementProgressContext } from '@/lib/achievements/createEmptyAchievementProgressContext'
import { unlockThresholdAchievements } from '@/lib/achievements/unlockThresholdAchievements'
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

  const previous = state.monsterKillCountsByMonsterId[monsterId] ?? 0
  state.monsterKillCountsByMonsterId[monsterId] = previous + killCount

  const monsterKinds = new Set(['monsterKills'] as const)

  return unlockThresholdAchievements(
    state,
    achievements,
    createEmptyAchievementProgressContext(),
    unlockedAtMs,
    monsterKinds,
  )
}