import type { PetAbility } from '@/types/pets/petAbility'

export type Pet = {
  id: string
  name: string
  /** Basename for `public/assets/pets/<icon>.png`. */
  icon: string
  description: string
  /** Up to three companion capabilities (buff, collect, etc.). */
  abilities: PetAbility[]
}