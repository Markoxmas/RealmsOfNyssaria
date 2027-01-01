import type { BossRespawnInterval } from '@/types/bosses/bossRespawnInterval'

const MS_PER_HOUR = 60 * 60 * 1000
const MS_PER_DAY = 24 * MS_PER_HOUR

export function getBossRespawnIntervalMs(interval: BossRespawnInterval): number {
  const unitMs = interval.unit === 'hour' ? MS_PER_HOUR : MS_PER_DAY
  return interval.amount * unitMs
}