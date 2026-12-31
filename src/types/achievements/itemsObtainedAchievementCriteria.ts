export type ItemObtainedAchievementRequirement = {
  itemId: string
  target: number
}

export type ItemsObtainedAchievementCriteria = {
  kind: 'itemsObtained'
  requirements: ItemObtainedAchievementRequirement[]
}