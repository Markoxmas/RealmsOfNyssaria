import type { BossRespawnInterval } from '@/types/bosses/bossRespawnInterval'

export function formatBossRespawnIntervalLabel(interval: BossRespawnInterval): string {
  const unitLabel = interval.unit === 'hour' ? 'hour' : 'day'
  const withPlural = interval.amount === 1 ? unitLabel : `${unitLabel}s`
  return `Every ${interval.amount} ${withPlural}`
}