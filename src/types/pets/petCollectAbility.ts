import type { PetCollectDropEntry } from '@/types/pets/petCollectDropEntry'

export type PetCollectAbility = {
  id: string
  type: 'collect'
  name: string
  description: string
  /** Time between gather rolls. */
  intervalMs: number
  drops: PetCollectDropEntry[]
}