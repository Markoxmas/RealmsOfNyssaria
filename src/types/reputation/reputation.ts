export type Reputation = {
  id: string
  name: string
  description: string
  /** Minimum standing points required for each level (8 entries; strictly increasing). */
  levelThresholds: readonly number[]
}