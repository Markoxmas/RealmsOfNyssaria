import type { CraftStack } from '@/types/professions/craftStack'

export type Craft = {
  id: string
  /** Minimum profession level required to use this recipe. */
  level: number
  /** Time to complete one craft, in milliseconds. */
  duration: number
  /** Profession experience granted per craft. */
  exp: number
  materials: CraftStack[]
  output: CraftStack[]
}
