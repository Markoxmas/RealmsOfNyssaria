import { unlockThresholdAchievements } from '@/lib/achievements/unlockThresholdAchievements'
import type { Achievement } from '@/types/achievements/achievement'
import type { AchievementsState } from '@/types/achievements/achievementsState'

type ItemObtainGain = {
  itemId: string
  amount: number
}

/** Increments lifetime item obtain counts (not reduced by selling or consuming). */
export function applyItemObtainCountsToAchievements(
  state: AchievementsState,
  achievements: Achievement[],
  gains: ItemObtainGain[],
  obtainedAtMs: number,
): string[] {
  if (gains.length === 0) {
    return []
  }

  for (const gain of gains) {
    if (gain.amount <= 0) {
      continue
    }

    const previous = state.itemObtainCountsByItemId[gain.itemId] ?? 0
    state.itemObtainCountsByItemId[gain.itemId] = previous + gain.amount
  }

  const itemAchievements = achievements.filter(
    (achievement) => achievement.criteria.kind === 'itemsObtained',
  )

  return unlockThresholdAchievements(
    state,
    itemAchievements,
    (achievement) => {
      if (achievement.criteria.kind !== 'itemsObtained') {
        return null
      }

      return state.itemObtainCountsByItemId[achievement.criteria.itemId] ?? 0
    },
    obtainedAtMs,
  )
}