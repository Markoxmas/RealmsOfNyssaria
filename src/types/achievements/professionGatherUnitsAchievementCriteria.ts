export type ProfessionGatherUnitsAchievementRequirement = {
  professionId: string
  target: number
}

export type ProfessionGatherUnitsAchievementCriteria = {
  kind: 'professionGatherUnits'
  requirements: ProfessionGatherUnitsAchievementRequirement[]
}