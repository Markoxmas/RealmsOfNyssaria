export type GatherTaskProgress = {
  unitsCompleted: number
  amount: number
  /** Progress on the current unit being gathered, from 0 to 1. */
  unitFraction: number
  /** Overall progress across all units, from 0 to 1. */
  overallFraction: number
  remainingMs: number
  isComplete: boolean
}
