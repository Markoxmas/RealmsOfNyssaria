export type ActivePetCollectTask = {
  petId: string
  abilityId: string
  /** When the player started this gather assignment (display). */
  taskStartedAtMs: number
  /** Anchor for the current gather interval (resets on activate and on claim). */
  cycleStartedAtMs: number
}