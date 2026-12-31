export type ProfessionCraftUnitsAchievementRequirement = {
  professionId: string
  target: number
}

export type ProfessionCraftUnitsAchievementCriteria = {
  kind: 'professionCraftUnits'
  requirements: ProfessionCraftUnitsAchievementRequirement[]
}