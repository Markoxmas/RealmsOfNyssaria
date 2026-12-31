import type { Pet } from '@/types/pets/pet'
import type { PetBuffAbility } from '@/types/pets/petBuffAbility'

export function findPetBuffAbility(pet: Pet, abilityId: string): PetBuffAbility | undefined {
  const ability = pet.abilities.find((entry) => entry.id === abilityId)
  if (!ability || ability.type !== 'buff') {
    return undefined
  }

  return ability
}