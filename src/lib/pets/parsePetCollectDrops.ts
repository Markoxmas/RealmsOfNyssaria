import type { PetCollectDropEntry } from '@/types/pets/petCollectDropEntry'

function isDropEntry(value: unknown): value is PetCollectDropEntry {
  if (typeof value !== 'object' || value === null) {
    return false
  }

  const entry = value as Record<string, unknown>
  return (
    typeof entry.itemId === 'string' &&
    entry.itemId.length > 0 &&
    typeof entry.chance === 'number' &&
    Number.isFinite(entry.chance) &&
    entry.chance > 0 &&
    entry.chance <= 100
  )
}

export function parsePetCollectDrops(raw: unknown, abilityId: string, petId: string): PetCollectDropEntry[] {
  if (!Array.isArray(raw) || raw.length === 0) {
    throw new Error(
      `Pet "${petId}" collect ability "${abilityId}" requires a non-empty drops array.`,
    )
  }

  if (!raw.every(isDropEntry)) {
    throw new Error(`Pet "${petId}" collect ability "${abilityId}" has invalid drops.`)
  }

  const chanceTotal = raw.reduce((sum, entry) => sum + entry.chance, 0)
  if (Math.abs(chanceTotal - 100) > 0.000_1) {
    throw new Error(
      `Pet "${petId}" collect ability "${abilityId}" drop chances must sum to 100 (got ${chanceTotal}).`,
    )
  }

  return raw
}