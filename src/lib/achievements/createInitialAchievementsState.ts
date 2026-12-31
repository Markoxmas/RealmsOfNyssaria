import type { AchievementsState } from '@/types/achievements/achievementsState'
import type { AchievementsSliceState } from '@/types/achievements/achievementsSliceState'

export function createInitialAchievementsState(): AchievementsState {
  return {
    monsterKillCountsByMonsterId: {},
    itemObtainCountsByItemId: {},
    itemObtainCountsByItemType: {},
    professionGatherUnitsByProfessionId: {},
    professionCraftUnitsByProfessionId: {},
    unlockedAtByAchievementId: {},
  }
}

export function createInitialAchievementsSliceState(): AchievementsSliceState {
  return {
    ...createInitialAchievementsState(),
    pendingUnlockToasts: [],
  }
}