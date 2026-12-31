import type { AppThunk } from '@/app/store'
import { inventoryItemsAdded } from '@/features/inventory/inventorySlice'
import { flushPetCollectProgressToNow } from '@/features/pets/flushPetCollectProgressToNow'
import { petCollectRewardsClaimed } from '@/features/pets/petsSlice'
import type { PendingPetCollectLoot } from '@/types/pets/petsState'

export function claimPetCollectRewards(nowMs: number): AppThunk<PendingPetCollectLoot> {
  return (dispatch, getState) => {
    dispatch(flushPetCollectProgressToNow(nowMs))

    const pending = { ...getState().pets.pendingCollectLoot }
    const entries = Object.entries(pending).filter(([, amount]) => amount > 0)

    if (entries.length === 0) {
      return {}
    }

    for (const [itemId, amount] of entries) {
      dispatch(inventoryItemsAdded({ itemId, amount }))
    }

    dispatch(petCollectRewardsClaimed({ nowMs }))
    return pending
  }
}