import { createEmptyAchievementProgressContext } from '@/lib/achievements/createEmptyAchievementProgressContext'
import { unlockThresholdAchievements } from '@/lib/achievements/unlockThresholdAchievements'
import type { Achievement } from '@/types/achievements/achievement'
import type { AchievementsState } from '@/types/achievements/achievementsState'

export function applyProfessionCraftUnitsToAchievements(
  state: AchievementsState,
  achievements: Achievement[],
  professionId: string,
  amount: number,
  grantedAtMs: number,
): string[] {
  if (amount <= 0) {
    return []
  }

  const previous = state.professionCraftUnitsByProfessionId[professionId] ?? 0
  state.professionCraftUnitsByProfessionId[professionId] = previous + amount

  const craftKinds = new Set(['professionCraftUnits'] as const)

  return unlockThresholdAchievements(
    state,
    achievements,
    createEmptyAchievementProgressContext(),
    grantedAtMs,
    craftKinds,
  )
}