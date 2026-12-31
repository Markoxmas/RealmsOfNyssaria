import { petAbilityTypeIds, type PetAbilityType } from '@/types/pets/petAbilityType'

export function isPetAbilityType(value: unknown): value is PetAbilityType {
  return typeof value === 'string' && (petAbilityTypeIds as readonly string[]).includes(value)
}