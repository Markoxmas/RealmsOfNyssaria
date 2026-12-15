/** Deterministic estimate UI epoch (resets when combat power changes mid-task). */
export type CombatTaskTimeEstimate = {
  estimateStartedAt?: number
  estimateTotalMs?: number
}
