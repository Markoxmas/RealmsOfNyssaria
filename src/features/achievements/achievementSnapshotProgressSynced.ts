import { createAction } from '@reduxjs/toolkit'

export const achievementSnapshotProgressSynced = createAction<{
  professionLevelsById: Record<string, number>
  completedQuestIds: string[]
  ownedPetIds: string[]
  ownedMountIds: string[]
  syncedAtMs: number
}>('achievements/snapshotProgressSynced')