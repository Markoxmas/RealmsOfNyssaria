import type { AchievementCriteria } from '@/types/achievements/achievementCriteria'

export type Achievement = {
  id: string
  name: string
  description: string
  category: string
  criteria: AchievementCriteria
}