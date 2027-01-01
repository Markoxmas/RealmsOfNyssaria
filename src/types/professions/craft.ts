import type { CraftStack } from '@/types/professions/craftStack'
import type { ReputationGrant } from '@/types/reputation/reputationGrant'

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
  /** Standing changes per completed craft (× craft amount). */
  reputationOnCraft?: ReputationGrant[]
}
