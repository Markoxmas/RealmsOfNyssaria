import type { PendingPetCollectLoot } from '@/types/pets/petsState'

export function getPendingPetCollectLootTotal(pending: PendingPetCollectLoot): number {
  return Object.values(pending).reduce((sum, amount) => sum + amount, 0)
}