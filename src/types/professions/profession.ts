import type { ProfessionKind } from '@/types/professions/professionKind'

export type Profession = {
  id: string
  name: string
  kind: ProfessionKind
  /** Highest profession level. */
  maxLevel: number
  /** Experience required to go from level 1 to 2. */
  baseExp: number
  /** Geometric growth constant for experience per level. */
  expConst: number
  /**
   * Associated ids:
   * - gather: item ids from profession-items.yaml
   * - craft: craft ids from crafting.yaml
   */
  items: string[]
}
