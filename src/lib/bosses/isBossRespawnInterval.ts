import { isBossRespawnIntervalUnit } from '@/lib/bosses/isBossRespawnIntervalUnit'
import type { BossRespawnInterval } from '@/types/bosses/bossRespawnInterval'

export function isBossRespawnInterval(value: unknown): value is BossRespawnInterval {
  if (typeof value !== 'object' || value === null) {
    return false
  }

  const record = value as Record<string, unknown>

  return (
    isBossRespawnIntervalUnit(record.unit) &&
    typeof record.amount === 'number' &&
    Number.isInteger(record.amount) &&
    record.amount > 0
  )
}