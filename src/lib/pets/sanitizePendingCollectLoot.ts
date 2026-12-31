import type { PendingPetCollectLoot } from '@/types/pets/petsState'

export function sanitizePendingCollectLoot(value: unknown): PendingPetCollectLoot {
  if (typeof value !== 'object' || value === null) {
    return {}
  }

  const next: PendingPetCollectLoot = {}

  for (const [itemId, amount] of Object.entries(value)) {
    if (typeof amount !== 'number' || !Number.isInteger(amount) || amount <= 0) {
      continue
    }

    next[itemId] = amount
  }

  return next
}