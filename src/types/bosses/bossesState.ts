export type BossesState = {
  /** Unix ms when each boss becomes available again. Missing / past = available. */
  availableAtById: Record<string, number>
}
