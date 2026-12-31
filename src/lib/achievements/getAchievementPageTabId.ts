import type { AchievementCriteria } from '@/types/achievements/achievementCriteria'
import type { AchievementPageTabId } from '@/types/achievements/achievementPageTabId'

export function getAchievementPageTabId(criteria: AchievementCriteria): AchievementPageTabId {
  switch (criteria.kind) {
    case 'itemsObtained':
    case 'itemsObtainedByType':
      return 'items'
    case 'professionLevel':
    case 'professionGatherUnits':
    case 'professionCraftUnits':
      return 'professions'
    case 'questCompleted':
    case 'mapPartQuestsCompleted':
      return 'quests'
    case 'petsOwned':
    case 'petsOwnedCount':
    case 'mountsOwned':
    case 'mountsOwnedCount':
      return 'companions'
    case 'monsterKills':
      return 'monsters'
    default: {
      const _exhaustive: never = criteria
      return _exhaustive
    }
  }
}