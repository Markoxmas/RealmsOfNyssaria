import { createEmptyPetLoadout } from '@/lib/pets/createEmptyPetLoadout'
import type { PetLoadout } from '@/types/pets/petLoadout'
import { petLoadoutSlotCount } from '@/types/pets/petLoadoutSlotCount'

type KnownPets = Readonly<Record<string, unknown>>

/** Drops unknown ids, dedupes by slot order, and keeps three slots for restore from save data. */
export function sanitizePetLoadout(raw: unknown, knownPetsById: KnownPets): PetLoadout {
  const next = createEmptyPetLoadout()
  if (!Array.isArray(raw)) {
    return next
  }

  const seen = new Set<string>()

  for (let index = 0; index < petLoadoutSlotCount; index += 1) {
    const entry = index < raw.length ? raw[index] : null
    if (typeof entry !== 'string' || entry.length === 0) {
      continue
    }
    if (!Object.hasOwn(knownPetsById, entry) || seen.has(entry)) {
      continue
    }

    seen.add(entry)
    next[index as 0 | 1 | 2] = entry
  }

  return next
}