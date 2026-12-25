/** Character skill timers that carry from one kill into the next fight. */
export type BattleSkillRuntimeState = {
  skillReadyAtById: Record<string, number>
  gcdReadyAt: number
  busyUntil: number
}
