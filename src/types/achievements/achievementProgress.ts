export type AchievementProgress = {
  current: number
  target: number
  isUnlocked: boolean
  unlockedAtMs?: number
}