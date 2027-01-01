import { describe, expect, it } from 'vitest'
import { defaultGameConfig } from '@/config/default/loaders/game'
import bossesReducer, { selectBossRemainingMs } from '@/features/bosses/bossesSlice'
import { bossDefeated } from '@/features/bosses/bossDefeated'
import { getBossKillCreditIntervalIndex } from '@/lib/bosses/getBossKillCreditIntervalIndex'
import { getBossRespawnIntervalMs } from '@/lib/bosses/getBossRespawnIntervalMs'

const emptyBossesState = { lastCreditedIntervalIndexById: {} }
const hourlyInterval = { unit: 'hour' as const, amount: 1 }
const rootDayMs = defaultGameConfig.scheduling.rootDayMs
const hourMs = getBossRespawnIntervalMs(hourlyInterval)

describe('bossesReducer', () => {
  describe('bossDefeated', () => {
    it('stores the interval index from fight start time', () => {
      const fightStartedAtMs = new Date(2027, 0, 1, 1, 30).getTime()
      const next = bossesReducer(
        emptyBossesState,
        bossDefeated({
          bossId: 'dragon',
          fightStartedAtMs,
          respawnInterval: hourlyInterval,
        }),
      )

      const expectedIndex = getBossKillCreditIntervalIndex(fightStartedAtMs, rootDayMs, hourMs)
      expect(next.lastCreditedIntervalIndexById.dragon).toBe(expectedIndex)
    })

    it('updates the credited interval when the same boss is defeated again', () => {
      const firstStart = new Date(2027, 0, 1, 1, 0).getTime()
      const secondStart = new Date(2027, 0, 1, 3, 0).getTime()

      const afterFirst = bossesReducer(
        emptyBossesState,
        bossDefeated({
          bossId: 'dragon',
          fightStartedAtMs: firstStart,
          respawnInterval: hourlyInterval,
        }),
      )

      const next = bossesReducer(
        afterFirst,
        bossDefeated({
          bossId: 'dragon',
          fightStartedAtMs: secondStart,
          respawnInterval: hourlyInterval,
        }),
      )

      expect(next.lastCreditedIntervalIndexById.dragon).toBe(
        getBossKillCreditIntervalIndex(secondStart, rootDayMs, hourMs),
      )
    })
  })
})

describe('selectBossRemainingMs', () => {
  it('returns remaining milliseconds until the next interval boundary', () => {
    const fightStartedAtMs = new Date(2027, 0, 1, 1, 30).getTime()
    const afterFirst = bossesReducer(
      emptyBossesState,
      bossDefeated({
        bossId: 'dragon',
        fightStartedAtMs,
        respawnInterval: hourlyInterval,
      }),
    )

    const at135Ms = new Date(2027, 0, 1, 1, 35).getTime()
    const nextBoundaryMs = new Date(2027, 0, 1, 2, 0).getTime()

    expect(
      selectBossRemainingMs({ bosses: afterFirst }, 'dragon', at135Ms, hourlyInterval),
    ).toBe(nextBoundaryMs - at135Ms)
  })

  it('returns zero when the boss is available in a later interval', () => {
    const fightStartedAtMs = new Date(2027, 0, 1, 1, 59).getTime()
    const afterFirst = bossesReducer(
      emptyBossesState,
      bossDefeated({
        bossId: 'dragon',
        fightStartedAtMs,
        respawnInterval: hourlyInterval,
      }),
    )

    const afterBoundaryMs = new Date(2027, 0, 1, 2, 4).getTime()

    expect(
      selectBossRemainingMs({ bosses: afterFirst }, 'dragon', afterBoundaryMs, hourlyInterval),
    ).toBe(0)
  })

  it('returns zero when no credit exists', () => {
    const root = { bosses: { lastCreditedIntervalIndexById: {} } }

    expect(selectBossRemainingMs(root, 'dragon', 10_000, hourlyInterval)).toBe(0)
  })
})