export type BossesState = {
  /**
   * Last interval index (from scheduling root + boss respawnInterval) a kill was credited for.
   * Missing entry = never credited / can fight.
   */
  lastCreditedIntervalIndexById: Record<string, number>
}