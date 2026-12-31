export type AchievementsState = {
  monsterKillCountsByMonsterId: Record<string, number>
  itemObtainCountsByItemId: Record<string, number>
  unlockedAtByAchievementId: Record<string, number>
}