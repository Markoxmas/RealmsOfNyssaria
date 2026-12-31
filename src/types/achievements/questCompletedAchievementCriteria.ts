export type QuestCompletedAchievementRequirement = {
  questId: string
}

export type QuestCompletedAchievementCriteria = {
  kind: 'questCompleted'
  requirements: QuestCompletedAchievementRequirement[]
}