import type { AppThunk } from '@/app/appThunk'
import { achievementSnapshotProgressSynced } from '@/features/achievements/achievementSnapshotProgressSynced'

export const syncAchievementSnapshotFromState = (): AppThunk => (dispatch, getState) => {
  const state = getState()
  const professionLevelsById = Object.fromEntries(
    Object.entries(state.professions.progressById).map(([professionId, progress]) => [
      professionId,
      progress.level,
    ]),
  )

  const completedQuestIds = Object.entries(state.quests.byId)
    .filter(([, entry]) => entry.status === 'completed')
    .map(([questId]) => questId)

  dispatch(
    achievementSnapshotProgressSynced({
      professionLevelsById,
      completedQuestIds,
      ownedPetIds: state.pets.ownedPetIds,
      ownedMountIds: state.mounts.ownedMountIds,
      syncedAtMs: Date.now(),
    }),
  )
}