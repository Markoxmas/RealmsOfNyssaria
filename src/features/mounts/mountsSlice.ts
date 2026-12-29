import { createSlice, type PayloadAction } from '@reduxjs/toolkit'
import { defaultMountsById } from '@/config/default/loaders/mounts'
import { createInitialMountsState } from '@/lib/mounts/createInitialMountsState'
import type { Mount } from '@/types/mounts/mount'
import type { MountsState } from '@/types/mounts/mountsState'

const initialState: MountsState = createInitialMountsState()

const mountsSlice = createSlice({
  name: 'mounts',
  initialState,
  reducers: {
    mountUnlocked(state, action: PayloadAction<{ mountId: string }>) {
      const { mountId } = action.payload
      if (!defaultMountsById[mountId] || state.ownedMountIds.includes(mountId)) {
        return
      }

      state.ownedMountIds.push(mountId)
    },
  },
})

export const { mountUnlocked } = mountsSlice.actions

export const selectOwnedMountIds = (state: { mounts: MountsState }): string[] =>
  state.mounts.ownedMountIds

export const selectIsMountOwned = (
  state: { mounts: MountsState },
  mountId: string,
): boolean => state.mounts.ownedMountIds.includes(mountId)

export function selectOwnedMounts(state: { mounts: MountsState }): Mount[] {
  return state.mounts.ownedMountIds
    .map((mountId) => defaultMountsById[mountId])
    .filter((mount): mount is Mount => mount !== undefined)
}

export default mountsSlice.reducer