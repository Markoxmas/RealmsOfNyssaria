export type GameCombatConfig = {
  /** Seconds the character waits dead before the next battle segment resumes. */
  resurrectionSeconds: number
  /** Max simulated time for one monster encounter before the fight aborts with no kill. */
  maxSingleFightSeconds: number
}