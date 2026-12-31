import type { AchievementProgressContext } from '@/types/achievements/achievementProgressContext'

export function createEmptyAchievementProgressContext(): AchievementProgressContext {
  return {
    professionLevelsById: {},
    completedQuestIds: new Set(),
    ownedPetIds: new Set(),
    ownedMountIds: new Set(),
  }
}