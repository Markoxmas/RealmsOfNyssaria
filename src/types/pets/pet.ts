import type { PetAbilityType } from '@/types/pets/petAbilityType'

export type Pet = {
  id: string
  name: string
  /** Basename for `public/assets/pets/<icon>.png`. */
  icon: string
  ability: PetAbilityType
  /** Player-facing description of what this pet can do when assigned (tasks not implemented yet). */
  description: string
}