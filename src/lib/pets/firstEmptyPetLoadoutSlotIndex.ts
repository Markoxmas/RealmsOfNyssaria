import { petLoadoutSlotCount } from '@/types/pets/petLoadoutSlotCount'
import type { PetLoadout } from '@/types/pets/petLoadout'

export function firstEmptyPetLoadoutSlotIndex(loadout: PetLoadout): number | null {
  for (let index = 0; index < petLoadoutSlotCount; index += 1) {
    if (loadout[index] === null) {
      return index
    }
  }

  return null
}