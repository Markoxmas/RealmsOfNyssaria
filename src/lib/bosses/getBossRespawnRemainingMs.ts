import { getBossKillCreditIntervalIndex } from '@/lib/bosses/getBossKillCreditIntervalIndex'
import { getBossIntervalStartMs } from '@/lib/bosses/getBossIntervalStartMs'

export function getBossRespawnRemainingMs(
  nowMs: number,
  lastCreditedIntervalIndex: number | undefined,
  rootDayMs: number,
  intervalMs: number,
): number {
  if (lastCreditedIntervalIndex === undefined) {
    return 0
  }

  const currentIntervalIndex = getBossKillCreditIntervalIndex(nowMs, rootDayMs, intervalMs)
  if (currentIntervalIndex > lastCreditedIntervalIndex) {
    return 0
  }

  const nextIntervalStartMs = getBossIntervalStartMs(
    lastCreditedIntervalIndex + 1,
    rootDayMs,
    intervalMs,
  )

  return Math.max(0, nextIntervalStartMs - nowMs)
}