import type { ItemType } from '@/types/items/itemType'

export type ItemTypeObtainedAchievementRequirement = {
  itemType: ItemType
  target: number
}

export type ItemsObtainedByTypeAchievementCriteria = {
  kind: 'itemsObtainedByType'
  requirements: ItemTypeObtainedAchievementRequirement[]
}