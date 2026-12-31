import { createAchievementUnlockToasts } from '@/lib/achievements/createAchievementUnlockToasts'
import type { AchievementsSliceState } from '@/types/achievements/achievementsSliceState'

export function appendAchievementUnlockToasts(
  state: AchievementsSliceState,
  newlyUnlockedAchievementIds: string[],
  unlockedAtMs: number,
): void {
  if (newlyUnlockedAchievementIds.length === 0) {
    return
  }

  state.pendingUnlockToasts.push(
    ...createAchievementUnlockToasts(newlyUnlockedAchievementIds, unlockedAtMs),
  )
}