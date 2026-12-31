import type { PetDragPayload } from '@/types/pets/petDragPayload'
import { isPetLoadoutSlotIndex } from '@/types/pets/petLoadout'

export function parsePetDragPayload(value: string): PetDragPayload | null {
  if (value.length === 0) {
    return null
  }

  try {
    const parsed = JSON.parse(value) as PetDragPayload

    if (parsed.source === 'roster') {
      if (typeof parsed.petId !== 'string' || parsed.petId.length === 0) {
        return null
      }

      return parsed
    }

    if (parsed.source === 'loadout') {
      if (
        typeof parsed.petId !== 'string' ||
        parsed.petId.length === 0 ||
        !isPetLoadoutSlotIndex(parsed.slotIndex)
      ) {
        return null
      }

      return parsed
    }

    return null
  } catch {
    return null
  }
}

export function serializePetDragPayload(payload: PetDragPayload): string {
  return JSON.stringify(payload)
}