import type { ItemType } from '@/types/items/itemType'

export type AchievementsState = {
  monsterKillCountsByMonsterId: Record<string, number>
  itemObtainCountsByItemId: Record<string, number>
  itemObtainCountsByItemType: Partial<Record<ItemType, number>>
  professionGatherUnitsByProfessionId: Record<string, number>
  professionCraftUnitsByProfessionId: Record<string, number>
  unlockedAtByAchievementId: Record<string, number>
  rewardsClaimedAtByAchievementId: Record<string, number>
}