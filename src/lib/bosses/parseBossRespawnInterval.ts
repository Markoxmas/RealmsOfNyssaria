import { isBossRespawnInterval } from '@/lib/bosses/isBossRespawnInterval'
import type { BossRespawnInterval } from '@/types/bosses/bossRespawnInterval'

export function parseBossRespawnInterval(
  value: unknown,
  sourceLabel: string,
): BossRespawnInterval | undefined {
  if (value === undefined) {
    return undefined
  }

  if (!isBossRespawnInterval(value)) {
    throw new Error(
      `${sourceLabel} respawnInterval must be an object with unit "hour" or "day" and a positive integer amount.`,
    )
  }

  return value
}