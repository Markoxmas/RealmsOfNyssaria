import { defaultAchievementsById } from '@/config/default/loaders/achievements'
import { isItemType } from '@/lib/items/isItemType'
import type { AchievementsState } from '@/types/achievements/achievementsState'
import type { ItemType } from '@/types/items/itemType'

export function sanitizePersistedAchievements(state: AchievementsState): AchievementsState {
  const monsterKillCountsByMonsterId: Record<string, number> = {}
  for (const [monsterId, count] of Object.entries(state.monsterKillCountsByMonsterId)) {
    if (typeof count !== 'number' || !Number.isInteger(count) || count < 0) {
      continue
    }
    monsterKillCountsByMonsterId[monsterId] = count
  }

  const unlockedAtByAchievementId: Record<string, number> = {}
  for (const [achievementId, unlockedAtMs] of Object.entries(state.unlockedAtByAchievementId)) {
    if (!defaultAchievementsById[achievementId]) {
      continue
    }
    if (typeof unlockedAtMs !== 'number' || !Number.isFinite(unlockedAtMs)) {
      continue
    }
    unlockedAtByAchievementId[achievementId] = unlockedAtMs
  }

  const rewardsClaimedAtByAchievementId: Record<string, number> = {}
  for (const [achievementId, claimedAtMs] of Object.entries(
    state.rewardsClaimedAtByAchievementId ?? {},
  )) {
    if (!defaultAchievementsById[achievementId]) {
      continue
    }
    if (!defaultAchievementsById[achievementId]?.rewardItem) {
      continue
    }
    if (typeof claimedAtMs !== 'number' || !Number.isFinite(claimedAtMs)) {
      continue
    }
    rewardsClaimedAtByAchievementId[achievementId] = claimedAtMs
  }

  const itemObtainCountsByItemId: Record<string, number> = {}
  for (const [itemId, count] of Object.entries(state.itemObtainCountsByItemId ?? {})) {
    if (typeof count !== 'number' || !Number.isInteger(count) || count < 0) {
      continue
    }
    itemObtainCountsByItemId[itemId] = count
  }

  const itemObtainCountsByItemType: Partial<Record<ItemType, number>> = {}
  for (const [itemType, count] of Object.entries(state.itemObtainCountsByItemType ?? {})) {
    if (!isItemType(itemType)) {
      continue
    }
    if (typeof count !== 'number' || !Number.isInteger(count) || count < 0) {
      continue
    }
    itemObtainCountsByItemType[itemType] = count
  }

  const professionGatherUnitsByProfessionId: Record<string, number> = {}
  for (const [professionId, count] of Object.entries(
    state.professionGatherUnitsByProfessionId ?? {},
  )) {
    if (typeof count !== 'number' || !Number.isInteger(count) || count < 0) {
      continue
    }
    professionGatherUnitsByProfessionId[professionId] = count
  }

  const professionCraftUnitsByProfessionId: Record<string, number> = {}
  for (const [professionId, count] of Object.entries(
    state.professionCraftUnitsByProfessionId ?? {},
  )) {
    if (typeof count !== 'number' || !Number.isInteger(count) || count < 0) {
      continue
    }
    professionCraftUnitsByProfessionId[professionId] = count
  }

  return {
    monsterKillCountsByMonsterId,
    itemObtainCountsByItemId,
    itemObtainCountsByItemType,
    professionGatherUnitsByProfessionId,
    professionCraftUnitsByProfessionId,
    unlockedAtByAchievementId,
    rewardsClaimedAtByAchievementId,
  }
}