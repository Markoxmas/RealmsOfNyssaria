import { parseActivePetBuffAbilityKey } from '@/types/pets/activePetBuffAbilityKey'
import type { ActivePetBuffAbilityKey } from '@/types/pets/activePetBuffAbilityKey'

export function removeActiveBuffsForPet(
  keys: ActivePetBuffAbilityKey[],
  petId: string,
): ActivePetBuffAbilityKey[] {
  return keys.filter((key) => {
    const parsed = parseActivePetBuffAbilityKey(key)
    return parsed?.petId !== petId
  })
}