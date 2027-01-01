import { describe, expect, it } from 'vitest'
import { defaultGameConfig } from '@/config/default/loaders/game'
import { getBossKillCreditIntervalIndex } from '@/lib/bosses/getBossKillCreditIntervalIndex'
import { getBossRespawnIntervalMs } from '@/lib/bosses/getBossRespawnIntervalMs'
import { getBossRespawnRemainingMs } from '@/lib/bosses/getBossRespawnRemainingMs'
import type { BossRespawnInterval } from '@/types/bosses/bossRespawnInterval'

const hourlyInterval: BossRespawnInterval = { unit: 'hour', amount: 1 }

describe('getBossRespawnRemainingMs', () => {
  const rootDayMs = defaultGameConfig.scheduling.rootDayMs
  const intervalMs = getBossRespawnIntervalMs(hourlyInterval)

  it('returns zero when the boss was never credited', () => {
    const nowMs = new Date(2027, 0, 1, 1, 35).getTime()
    expect(getBossRespawnRemainingMs(nowMs, undefined, rootDayMs, intervalMs)).toBe(0)
  })

  it('counts down to the next hour boundary after a kill in the current interval', () => {
    const fightStartedMs = new Date(2027, 0, 1, 1, 30).getTime()
    const creditedIndex = getBossKillCreditIntervalIndex(fightStartedMs, rootDayMs, intervalMs)
    const at135Ms = new Date(2027, 0, 1, 1, 35).getTime()
    const nextBoundaryMs = new Date(2027, 0, 1, 2, 0).getTime()

    expect(getBossRespawnRemainingMs(at135Ms, creditedIndex, rootDayMs, intervalMs)).toBe(
      nextBoundaryMs - at135Ms,
    )
  })

  it('allows another attempt immediately when the fight started before the boundary but ended after it', () => {
    const fightStartedMs = new Date(2027, 0, 1, 1, 59).getTime()
    const creditedIndex = getBossKillCreditIntervalIndex(fightStartedMs, rootDayMs, intervalMs)
    const afterBoundaryMs = new Date(2027, 0, 1, 2, 4).getTime()

    expect(getBossRespawnRemainingMs(afterBoundaryMs, creditedIndex, rootDayMs, intervalMs)).toBe(0)
  })
})