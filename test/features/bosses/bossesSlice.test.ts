import { describe, expect, it } from 'vitest'
import bossesReducer, {
  selectBossAvailableAt,
  selectBossRemainingMs,
} from '@/features/bosses/bossesSlice'
import { bossDefeated } from '@/features/bosses/bossDefeated'

const emptyBossesState = { availableAtById: {} }

describe('bossesReducer', () => {
  describe('bossDefeated', () => {
    it('stores the next available time from defeat time plus respawn seconds', () => {
      const next = bossesReducer(
        emptyBossesState,
        bossDefeated({
          bossId: 'dragon',
          defeatedAt: 10_000,
          respawnSeconds: 30,
        }),
      )

      expect(next.availableAtById.dragon).toBe(40_000)
    })

    it('updates the available time when the same boss is defeated again', () => {
      const afterFirst = bossesReducer(
        emptyBossesState,
        bossDefeated({
          bossId: 'dragon',
          defeatedAt: 10_000,
          respawnSeconds: 30,
        }),
      )

      const next = bossesReducer(
        afterFirst,
        bossDefeated({
          bossId: 'dragon',
          defeatedAt: 50_000,
          respawnSeconds: 60,
        }),
      )

      expect(next.availableAtById.dragon).toBe(110_000)
    })

    it('does not change state when respawnSeconds is zero', () => {
      const next = bossesReducer(
        emptyBossesState,
        bossDefeated({
          bossId: 'dragon',
          defeatedAt: 10_000,
          respawnSeconds: 0,
        }),
      )

      expect(next).toEqual(emptyBossesState)
    })

    it('does not change state when respawnSeconds is negative', () => {
      const next = bossesReducer(
        emptyBossesState,
        bossDefeated({
          bossId: 'dragon',
          defeatedAt: 10_000,
          respawnSeconds: -5,
        }),
      )

      expect(next).toEqual(emptyBossesState)
    })
  })
})

describe('selectBossAvailableAt', () => {
  it('returns the stored available timestamp for a boss', () => {
    const root = { bosses: { availableAtById: { dragon: 40_000 } } }

    expect(selectBossAvailableAt(root, 'dragon')).toBe(40_000)
  })

  it('returns undefined when the boss has no respawn entry', () => {
    const root = { bosses: { availableAtById: {} } }

    expect(selectBossAvailableAt(root, 'dragon')).toBeUndefined()
  })
})

describe('selectBossRemainingMs', () => {
  it('returns remaining milliseconds until the boss is available', () => {
    const root = { bosses: { availableAtById: { dragon: 40_000 } } }

    expect(selectBossRemainingMs(root, 'dragon', 25_000)).toBe(15_000)
  })

  it('returns zero when the boss is already available', () => {
    const root = { bosses: { availableAtById: { dragon: 40_000 } } }

    expect(selectBossRemainingMs(root, 'dragon', 40_000)).toBe(0)
    expect(selectBossRemainingMs(root, 'dragon', 50_000)).toBe(0)
  })

  it('returns zero when no respawn entry exists', () => {
    const root = { bosses: { availableAtById: {} } }

    expect(selectBossRemainingMs(root, 'dragon', 10_000)).toBe(0)
  })
})
