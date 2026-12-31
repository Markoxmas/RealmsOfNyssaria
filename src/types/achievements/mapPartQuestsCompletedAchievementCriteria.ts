export type MapPartQuestCompletedAchievementRequirement = {
  questId: string
}

export type MapPartQuestsCompletedAchievementCriteria = {
  kind: 'mapPartQuestsCompleted'
  mapPartId: string
  requirements: MapPartQuestCompletedAchievementRequirement[]
}