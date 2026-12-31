export type AchievementsState = {
  monsterKillCountsByMonsterId: Record<string, number>
  unlockedAtByAchievementId: Record<string, number>
}