/** Resolved gatherable item for profession task / profession page UI. */
export type ProfessionGatherItem = {
  id: string
  name: string
  /** Time to gather one unit, in milliseconds. */
  duration: number
  /** Profession experience granted per gathered unit. */
  exp: number
  /** Minimum profession level required to gather. */
  level: number
}
