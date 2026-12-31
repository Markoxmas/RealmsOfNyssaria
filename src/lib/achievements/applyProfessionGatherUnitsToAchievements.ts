import { defaultProfessionsById } from '@/config/default/loaders/professions'
import { defaultItemsById } from '@/config/default/loaders/items'
import { createEmptyAchievementProgressContext } from '@/lib/achievements/createEmptyAchievementProgressContext'
import { isGatherProfessionItem } from '@/lib/items/isGatherProfessionItem'
import { unlockThresholdAchievements } from '@/lib/achievements/unlockThresholdAchievements'
import type { Achievement } from '@/types/achievements/achievement'
import type { AchievementsState } from '@/types/achievements/achievementsState'

export function applyProfessionGatherUnitsToAchievements(
  state: AchievementsState,
  achievements: Achievement[],
  itemId: string,
  amount: number,
  grantedAtMs: number,
): string[] {
  if (amount <= 0) {
    return []
  }

  const item = defaultItemsById[itemId]
  if (!item || !isGatherProfessionItem(item)) {
    return []
  }

  const profession = defaultProfessionsById[item.subtype]
  if (!profession || profession.kind !== 'gather' || !profession.items.includes(itemId)) {
    return []
  }

  const previous = state.professionGatherUnitsByProfessionId[item.subtype] ?? 0
  state.professionGatherUnitsByProfessionId[item.subtype] = previous + amount

  const gatherKinds = new Set(['professionGatherUnits'] as const)

  return unlockThresholdAchievements(
    state,
    achievements,
    createEmptyAchievementProgressContext(),
    grantedAtMs,
    gatherKinds,
  )
}