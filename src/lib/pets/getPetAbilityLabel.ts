import type { PetAbilityType } from '@/types/pets/petAbilityType'

const labels: Record<PetAbilityType, string> = {
  buff: 'Buff companion',
  collect: 'Gatherer',
}

export function getPetAbilityLabel(ability: PetAbilityType): string {
  return labels[ability]
}