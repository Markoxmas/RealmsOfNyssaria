import { createSlice } from '@reduxjs/toolkit'
import { bossDefeated } from '@/features/bosses/bossDefeated'
import type { BossesState } from '@/types/bosses/bossesState'

const initialState: BossesState = {
  availableAtById: {},
}

const bossesSlice = createSlice({
  name: 'bosses',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(bossDefeated, (state, action) => {
      const { bossId, defeatedAt, respawnSeconds } = action.payload
      if (respawnSeconds <= 0) {
        return
      }

      state.availableAtById[bossId] = defeatedAt + respawnSeconds * 1000
    })
  },
})

export const selectBossAvailableAt = (
  state: { bosses: BossesState },
  bossId: string,
): number | undefined => state.bosses.availableAtById[bossId]

export const selectBossRemainingMs = (
  state: { bosses: BossesState },
  bossId: string,
  nowMs: number,
): number => {
  const availableAt = state.bosses.availableAtById[bossId]
  if (availableAt === undefined) {
    return 0
  }

  return Math.max(0, availableAt - nowMs)
}

export default bossesSlice.reducer
