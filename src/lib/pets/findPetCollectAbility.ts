import type { Pet } from '@/types/pets/pet'
import type { PetCollectAbility } from '@/types/pets/petCollectAbility'

export function findPetCollectAbility(pet: Pet, abilityId: string): PetCollectAbility | undefined {
  const ability = pet.abilities.find((entry) => entry.id === abilityId)
  if (!ability || ability.type !== 'collect') {
    return undefined
  }

  return ability
}