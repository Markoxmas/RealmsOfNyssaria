import { createSlice } from '@reduxjs/toolkit'
import { createInitialReputationState } from '@/lib/reputation/createInitialReputationState'
import type { ReputationSliceState } from '@/types/reputation/reputationSliceState'
import type { ReputationState } from '@/types/reputation/reputationState'

const initialState: ReputationSliceState = createInitialReputationState()

const reputationSlice = createSlice({
  name: 'reputation',
  initialState,
  reducers: {},
})

export const selectReputationState = (state: { reputation: ReputationState }): ReputationState =>
  state.reputation

export const selectReputationPoints = (
  state: { reputation: ReputationState },
  reputationId: string,
): number => state.reputation.pointsByReputationId[reputationId] ?? 0

export default reputationSlice.reducer