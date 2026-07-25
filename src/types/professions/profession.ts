export type Profession = {
  id: string
  name: string
  /** Highest profession level. */
  maxLevel: number
  /** Experience required to go from level 1 to 2. */
  baseExp: number
  /** Geometric growth constant for experience per level. */
  expConst: number
  /** Item ids from items.yaml associated with this profession. */
  items: string[]
}
