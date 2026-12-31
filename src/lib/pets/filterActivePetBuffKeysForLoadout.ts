import { parseActivePetBuffAbilityKey } from '@/types/pets/activePetBuffAbilityKey'
import type { ActivePetBuffAbilityKey } from '@/types/pets/activePetBuffAbilityKey'
import type { PetLoadout } from '@/types/pets/petLoadout'

export function filterActivePetBuffKeysForLoadout(
  keys: ActivePetBuffAbilityKey[],
  loadout: PetLoadout,
): ActivePetBuffAbilityKey[] {
  const slottedPetIds = new Set(loadout.filter((petId): petId is string => petId !== null))

  return keys.filter((key) => {
    const parsed = parseActivePetBuffAbilityKey(key)
    return parsed !== null && slottedPetIds.has(parsed.petId)
  })
}