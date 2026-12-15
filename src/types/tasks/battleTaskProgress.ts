export type BattleTaskProgress = {
  defeated: number
  amount: number
  fraction: number
  remainingMs: number
  isComplete: boolean
  /** Deterministic estimate duration for the current epoch (see task `estimateTotalMs`). */
  estimatedTotalMs?: number
  /** Elapsed ms since `estimateStartedAt` on the task. */
  elapsedMs?: number
  /** Elapsed / estimated, capped at 1 for the time bar. */
  timeFraction?: number
}
