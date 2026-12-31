import { findPetBuffAbility } from '@/lib/pets/findPetBuffAbility'
import { parseActivePetBuffAbilityKey } from '@/types/pets/activePetBuffAbilityKey'
import type { ActivePetBuffAbilityKey } from '@/types/pets/activePetBuffAbilityKey'
import type { Pet } from '@/types/pets/pet'
import type { PetLoadout } from '@/types/pets/petLoadout'

export function sanitizeActivePetBuffAbilityKeys(
  raw: unknown,
  loadout: PetLoadout,
  petsById: Readonly<Record<string, Pet>>,
): ActivePetBuffAbilityKey[] {
  if (!Array.isArray(raw)) {
    return []
  }

  const slottedPetIds = new Set(loadout.filter((petId): petId is string => petId !== null))
  const seen = new Set<string>()
  const next: ActivePetBuffAbilityKey[] = []

  for (const entry of raw) {
    if (typeof entry !== 'string' || entry.length === 0 || seen.has(entry)) {
      continue
    }

    const parsed = parseActivePetBuffAbilityKey(entry)
    if (!parsed || !slottedPetIds.has(parsed.petId)) {
      continue
    }

    const pet = petsById[parsed.petId]
    if (!pet || !findPetBuffAbility(pet, parsed.abilityId)) {
      continue
    }

    seen.add(entry)
    next.push(entry)
  }

  return next
}