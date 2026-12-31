import { defaultAchievementsById } from '@/config/default/loaders/achievements'
import type { AchievementUnlockToast } from '@/types/achievements/achievementUnlockToast'

export function createAchievementUnlockToasts(
  achievementIds: string[],
  unlockedAtMs: number,
): AchievementUnlockToast[] {
  const toasts: AchievementUnlockToast[] = []

  for (let index = 0; index < achievementIds.length; index += 1) {
    const achievementId = achievementIds[index]
    if (!achievementId) {
      continue
    }

    const achievement = defaultAchievementsById[achievementId]
    if (!achievement) {
      continue
    }

    toasts.push({
      toastId: `${achievementId}-${unlockedAtMs}-${index}`,
      achievementId,
      achievementName: achievement.name,
    })
  }

  return toasts
}