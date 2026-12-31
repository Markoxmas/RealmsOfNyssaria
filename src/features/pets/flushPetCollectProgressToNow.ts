import type { AppThunk } from '@/app/store'
import { defaultPetsById } from '@/config/default/loaders/pets'
import { advancePetCollectProgress } from '@/lib/pets/advancePetCollectProgress'
import { petCollectProgressAdvanced } from '@/features/pets/petsSlice'

export function flushPetCollectProgressToNow(nowMs: number): AppThunk {
  return (dispatch, getState) => {
    const { activeCollectTasksByPetId, pendingCollectLoot } = getState().pets

    if (Object.keys(activeCollectTasksByPetId).length === 0) {
      return
    }

    const result = advancePetCollectProgress({
      activeCollectTasksByPetId,
      pendingCollectLoot,
      nowMs,
      petsById: defaultPetsById,
      nextRandom: Math.random,
    })

    if (result.intervalsCompleted === 0) {
      return
    }

    dispatch(
      petCollectProgressAdvanced({
        activeCollectTasksByPetId: result.activeCollectTasksByPetId,
        pendingCollectLoot: result.pendingCollectLoot,
      }),
    )
  }
}