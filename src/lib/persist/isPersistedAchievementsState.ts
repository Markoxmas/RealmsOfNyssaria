import type { AchievementsState } from '@/types/achievements/achievementsState'

function isNonNegativeIntegerRecord(value: unknown): value is Record<string, number> {
  if (typeof value !== 'object' || value === null) {
    return false
  }

  return Object.entries(value as Record<string, unknown>).every(
    ([key, count]) =>
      typeof key === 'string' &&
      key.length > 0 &&
      typeof count === 'number' &&
      Number.isInteger(count) &&
      count >= 0,
  )
}

export function isPersistedAchievementsState(value: unknown): value is AchievementsState {
  if (typeof value !== 'object' || value === null) {
    return false
  }

  const achievements = value as Record<string, unknown>
  const unlockedAtByAchievementId = achievements.unlockedAtByAchievementId

  if (typeof unlockedAtByAchievementId !== 'object' || unlockedAtByAchievementId === null) {
    return false
  }

  const rewardsClaimedAtByAchievementId = achievements.rewardsClaimedAtByAchievementId
  if (
    rewardsClaimedAtByAchievementId !== undefined &&
    !isNonNegativeIntegerRecord(rewardsClaimedAtByAchievementId)
  ) {
    return false
  }

  const itemObtainCountsByItemId = achievements.itemObtainCountsByItemId
  if (
    itemObtainCountsByItemId !== undefined &&
    !isNonNegativeIntegerRecord(itemObtainCountsByItemId)
  ) {
    return false
  }

  const itemObtainCountsByItemType = achievements.itemObtainCountsByItemType
  if (
    itemObtainCountsByItemType !== undefined &&
    !isNonNegativeIntegerRecord(itemObtainCountsByItemType)
  ) {
    return false
  }

  const professionGatherUnitsByProfessionId = achievements.professionGatherUnitsByProfessionId
  if (
    professionGatherUnitsByProfessionId !== undefined &&
    !isNonNegativeIntegerRecord(professionGatherUnitsByProfessionId)
  ) {
    return false
  }

  const professionCraftUnitsByProfessionId = achievements.professionCraftUnitsByProfessionId
  if (
    professionCraftUnitsByProfessionId !== undefined &&
    !isNonNegativeIntegerRecord(professionCraftUnitsByProfessionId)
  ) {
    return false
  }

  return (
    isNonNegativeIntegerRecord(achievements.monsterKillCountsByMonsterId) &&
    Object.entries(unlockedAtByAchievementId as Record<string, unknown>).every(
      ([achievementId, unlockedAt]) =>
        typeof achievementId === 'string' &&
        achievementId.length > 0 &&
        typeof unlockedAt === 'number' &&
        Number.isFinite(unlockedAt),
    )
  )
}