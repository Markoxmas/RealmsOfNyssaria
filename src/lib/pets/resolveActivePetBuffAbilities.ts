import { findPetBuffAbility } from '@/lib/pets/findPetBuffAbility'
import { parseActivePetBuffAbilityKey } from '@/types/pets/activePetBuffAbilityKey'
import type { ActivePetBuffAbilityKey } from '@/types/pets/activePetBuffAbilityKey'
import type { Pet } from '@/types/pets/pet'
import type { PetBuffAbility } from '@/types/pets/petBuffAbility'

export type ResolvedActivePetBuffAbility = {
  key: ActivePetBuffAbilityKey
  petId: string
  petName: string
  ability: PetBuffAbility
}

export function resolveActivePetBuffAbilities(
  keys: readonly ActivePetBuffAbilityKey[],
  petsById: Readonly<Record<string, Pet>>,
): ResolvedActivePetBuffAbility[] {
  const resolved: ResolvedActivePetBuffAbility[] = []

  for (const key of keys) {
    const parsed = parseActivePetBuffAbilityKey(key)
    if (!parsed) {
      continue
    }

    const pet = petsById[parsed.petId]
    if (!pet) {
      continue
    }

    const ability = findPetBuffAbility(pet, parsed.abilityId)
    if (!ability) {
      continue
    }

    resolved.push({
      key,
      petId: pet.id,
      petName: pet.name,
      ability,
    })
  }

  return resolved
}