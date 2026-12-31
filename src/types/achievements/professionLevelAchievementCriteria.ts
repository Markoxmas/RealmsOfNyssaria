export type ProfessionLevelAchievementRequirement = {
  professionId: string
  target: number
}

export type ProfessionLevelAchievementCriteria = {
  kind: 'professionLevel'
  requirements: ProfessionLevelAchievementRequirement[]
}