import { defaultItemsById } from '@/config/default/loaders/items'
import { createEmptyAchievementProgressContext } from '@/lib/achievements/createEmptyAchievementProgressContext'
import { unlockThresholdAchievements } from '@/lib/achievements/unlockThresholdAchievements'
import type { Achievement } from '@/types/achievements/achievement'
import type { AchievementsState } from '@/types/achievements/achievementsState'
import type { ItemType } from '@/types/items/itemType'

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

    const item = defaultItemsById[gain.itemId]
    if (item) {
      const itemType = item.type as ItemType
      const typePrevious = state.itemObtainCountsByItemType[itemType] ?? 0
      state.itemObtainCountsByItemType[itemType] = typePrevious + gain.amount
    }
  }

  const itemKinds = new Set(['itemsObtained', 'itemsObtainedByType'] as const)

  return unlockThresholdAchievements(
    state,
    achievements,
    createEmptyAchievementProgressContext(),
    obtainedAtMs,
    itemKinds,
  )
}