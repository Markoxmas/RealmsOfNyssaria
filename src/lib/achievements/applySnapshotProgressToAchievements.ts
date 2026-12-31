import { buildAchievementProgressContext } from '@/lib/achievements/buildAchievementProgressContext'
import { unlockThresholdAchievements } from '@/lib/achievements/unlockThresholdAchievements'
import type { Achievement } from '@/types/achievements/achievement'
import type { AchievementsState } from '@/types/achievements/achievementsState'

export function applySnapshotProgressToAchievements(
  state: AchievementsState,
  achievements: Achievement[],
  professionLevelsById: Record<string, number>,
  completedQuestIds: string[],
  ownedPetIds: string[],
  ownedMountIds: string[],
  syncedAtMs: number,
): string[] {
  const context = buildAchievementProgressContext({
    professionProgressById: Object.fromEntries(
      Object.entries(professionLevelsById).map(([professionId, level]) => [
        professionId,
        { level, exp: 0 },
      ]),
    ),
    questEntriesById: Object.fromEntries(
      completedQuestIds.map((questId) => [
        questId,
        { status: 'completed' as const, killsByTargetId: {} },
      ]),
    ),
    ownedPetIds,
    ownedMountIds,
  })

  const snapshotKinds = new Set([
    'professionLevel',
    'questCompleted',
    'mapPartQuestsCompleted',
    'petsOwned',
    'mountsOwned',
    'petsOwnedCount',
    'mountsOwnedCount',
  ] as const)

  return unlockThresholdAchievements(
    state,
    achievements,
    context,
    syncedAtMs,
    snapshotKinds,
  )
}