import type { BossesState } from '@/types/bosses/bossesState'

const emptyBossesState: BossesState = {
  lastCreditedIntervalIndexById: {},
}

export function sanitizeBossesState(value: unknown): BossesState {
  if (typeof value !== 'object' || value === null) {
    return emptyBossesState
  }

  const record = value as Record<string, unknown>
  const lastCredited = record.lastCreditedIntervalIndexById

  if (typeof lastCredited === 'object' && lastCredited !== null) {
    const sanitized: Record<string, number> = {}
    for (const [bossId, intervalIndex] of Object.entries(lastCredited)) {
      if (
        typeof bossId === 'string' &&
        bossId.length > 0 &&
        typeof intervalIndex === 'number' &&
        Number.isInteger(intervalIndex)
      ) {
        sanitized[bossId] = intervalIndex
      }
    }

    return { lastCreditedIntervalIndexById: sanitized }
  }

  // Legacy saves used availableAtById (defeat + fixed seconds). Drop cooldown on load.
  return emptyBossesState
}