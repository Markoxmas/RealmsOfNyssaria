import type { BossRespawnIntervalUnit } from '@/types/bosses/bossRespawnInterval'

const bossRespawnIntervalUnits: BossRespawnIntervalUnit[] = ['hour', 'day']

export function isBossRespawnIntervalUnit(value: unknown): value is BossRespawnIntervalUnit {
  return typeof value === 'string' && bossRespawnIntervalUnits.includes(value as BossRespawnIntervalUnit)
}