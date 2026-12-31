import type { Pet } from '@/types/pets/pet'

export function getPetAssetUrl(pet: Pet): string {
  if (pet.icon.endsWith('.png') || pet.icon.endsWith('.jpeg') || pet.icon.endsWith('.jpg')) {
    return `/assets/pets/${pet.icon}`
  }

  return `/assets/pets/${pet.icon}.png`
}