import { defaultAchievementsById } from '@/config/default/loaders/achievements'
import type { AchievementsState } from '@/types/achievements/achievementsState'

export function sanitizePersistedAchievements(state: AchievementsState): AchievementsState {
  const monsterKillCountsByMonsterId: Record<string, number> = {}
  for (const [monsterId, count] of Object.entries(state.monsterKillCountsByMonsterId)) {
    if (typeof count !== 'number' || !Number.isInteger(count) || count < 0) {
      continue
    }
    monsterKillCountsByMonsterId[monsterId] = count
  }

  const unlockedAtByAchievementId: Record<string, number> = {}
  for (const [achievementId, unlockedAtMs] of Object.entries(state.unlockedAtByAchievementId)) {
    if (!defaultAchievementsById[achievementId]) {
      continue
    }
    if (typeof unlockedAtMs !== 'number' || !Number.isFinite(unlockedAtMs)) {
      continue
    }
    unlockedAtByAchievementId[achievementId] = unlockedAtMs
  }

  const itemObtainCountsByItemId: Record<string, number> = {}
  for (const [itemId, count] of Object.entries(state.itemObtainCountsByItemId ?? {})) {
    if (typeof count !== 'number' || !Number.isInteger(count) || count < 0) {
      continue
    }
    itemObtainCountsByItemId[itemId] = count
  }

  return {
    monsterKillCountsByMonsterId,
    itemObtainCountsByItemId,
    unlockedAtByAchievementId,
  }
}