export type BossRespawnIntervalUnit = 'hour' | 'day'

/** Boss becomes available again on the next grid boundary after a credited kill. */
export type BossRespawnInterval = {
  unit: BossRespawnIntervalUnit
  amount: number
}