import type { PetCollectDropEntry } from '@/types/pets/petCollectDropEntry'

/**
 * Picks one item id from weighted drops.
 * `random` should be in [0, 1); chances are percent weights summing to 100.
 */
export function rollPetCollectDrop(
  drops: readonly PetCollectDropEntry[],
  random: number,
): string {
  const roll = random * 100
  let cumulative = 0

  for (const drop of drops) {
    cumulative += drop.chance
    if (roll < cumulative) {
      return drop.itemId
    }
  }

  return drops[drops.length - 1]!.itemId
}