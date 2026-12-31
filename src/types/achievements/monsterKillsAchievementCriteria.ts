export type MonsterKillAchievementRequirement = {
  monsterId: string
  target: number
}

export type MonsterKillsAchievementCriteria = {
  kind: 'monsterKills'
  requirements: MonsterKillAchievementRequirement[]
}