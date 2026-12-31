const separator = '::'

export type ActivePetBuffAbilityKey = string

export function formatActivePetBuffAbilityKey(petId: string, abilityId: string): ActivePetBuffAbilityKey {
  return `${petId}${separator}${abilityId}`
}

export function parseActivePetBuffAbilityKey(
  key: ActivePetBuffAbilityKey,
): { petId: string; abilityId: string } | null {
  const index = key.indexOf(separator)
  if (index <= 0 || index === key.length - separator.length) {
    return null
  }

  const petId = key.slice(0, index)
  const abilityId = key.slice(index + separator.length)
  if (petId.length === 0 || abilityId.length === 0) {
    return null
  }

  return { petId, abilityId }
}