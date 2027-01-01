import { createSlice } from '@reduxjs/toolkit'
import { defaultGameConfig } from '@/config/default/loaders/game'
import { bossDefeated } from '@/features/bosses/bossDefeated'
import { getBossKillCreditIntervalIndex } from '@/lib/bosses/getBossKillCreditIntervalIndex'
import { getBossRespawnIntervalMs } from '@/lib/bosses/getBossRespawnIntervalMs'
import { getBossRespawnRemainingMs } from '@/lib/bosses/getBossRespawnRemainingMs'
import type { BossRespawnInterval } from '@/types/bosses/bossRespawnInterval'
import type { BossesState } from '@/types/bosses/bossesState'

const initialState: BossesState = {
  lastCreditedIntervalIndexById: {},
}

const bossesSlice = createSlice({
  name: 'bosses',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(bossDefeated, (state, action) => {
      const { bossId, fightStartedAtMs, respawnInterval } = action.payload
      const rootDayMs = defaultGameConfig.scheduling.rootDayMs
      const intervalMs = getBossRespawnIntervalMs(respawnInterval)
      if (intervalMs <= 0) {
        return
      }

      const creditedIndex = getBossKillCreditIntervalIndex(
        fightStartedAtMs,
        rootDayMs,
        intervalMs,
      )
      state.lastCreditedIntervalIndexById[bossId] = creditedIndex
    })
  },
})

export const selectBossLastCreditedIntervalIndex = (
  state: { bosses: BossesState },
  bossId: string,
): number | undefined => state.bosses.lastCreditedIntervalIndexById[bossId]

export function selectBossRemainingMs(
  state: { bosses: BossesState },
  bossId: string,
  nowMs: number,
  respawnInterval: BossRespawnInterval,
): number {
  const lastCreditedIndex = selectBossLastCreditedIntervalIndex(state, bossId)
  const rootDayMs = defaultGameConfig.scheduling.rootDayMs
  const intervalMs = getBossRespawnIntervalMs(respawnInterval)

  return getBossRespawnRemainingMs(nowMs, lastCreditedIndex, rootDayMs, intervalMs)
}

export default bossesSlice.reducer