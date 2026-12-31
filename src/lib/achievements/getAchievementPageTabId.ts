import type { AchievementCriteria } from '@/types/achievements/achievementCriteria'
import type { AchievementPageTabId } from '@/types/achievements/achievementPageTabId'

export function getAchievementPageTabId(criteria: AchievementCriteria): AchievementPageTabId {
  if (criteria.kind === 'itemsObtained') {
    return 'items'
  }

  return 'monsters'
}