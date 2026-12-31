import { createEmptyPetLoadout } from '@/lib/pets/createEmptyPetLoadout'
import { firstEmptyPetLoadoutSlotIndex } from '@/lib/pets/firstEmptyPetLoadoutSlotIndex'
import { petLoadoutSlotCount } from '@/types/pets/petLoadoutSlotCount'
import type { PetDragPayload } from '@/types/pets/petDragPayload'
import type { PetLoadout } from '@/types/pets/petLoadout'
import { isPetLoadoutSlotIndex } from '@/types/pets/petLoadout'

export type PetLoadoutDropTarget = { kind: 'slot'; slotIndex: number } | { kind: 'bar' }

function cloneLoadout(loadout: PetLoadout): PetLoadout {
  return [...loadout] as PetLoadout
}

function clearPetFromLoadout(loadout: PetLoadout, petId: string): PetLoadout {
  const next = cloneLoadout(loadout)
  for (let index = 0; index < petLoadoutSlotCount; index += 1) {
    if (next[index] === petId) {
      next[index] = null
    }
  }
  return next
}

function assignAtSlot(loadout: PetLoadout, petId: string, slotIndex: number): PetLoadout {
  if (!isPetLoadoutSlotIndex(slotIndex)) {
    return loadout
  }

  const cleared = clearPetFromLoadout(loadout, petId)
  const next = cloneLoadout(cleared)
  next[slotIndex] = petId
  return next
}

function swapSlots(loadout: PetLoadout, fromIndex: number, toIndex: number): PetLoadout {
  if (!isPetLoadoutSlotIndex(fromIndex) || !isPetLoadoutSlotIndex(toIndex) || fromIndex === toIndex) {
    return loadout
  }

  const next = cloneLoadout(loadout)
  const fromPet = next[fromIndex]
  const toPet = next[toIndex]
  next[fromIndex] = toPet
  next[toIndex] = fromPet
  return next
}

function moveLoadoutPetToSlot(loadout: PetLoadout, fromIndex: number, toIndex: number): PetLoadout {
  if (!isPetLoadoutSlotIndex(fromIndex) || !isPetLoadoutSlotIndex(toIndex) || fromIndex === toIndex) {
    return loadout
  }

  const petId = loadout[fromIndex]
  if (petId === null) {
    return loadout
  }

  const cleared = clearPetFromLoadout(loadout, petId)
  const next = cloneLoadout(cleared)
  next[toIndex] = petId
  return next
}

function placeLoadoutPet(loadout: PetLoadout, fromIndex: number, target: PetLoadoutDropTarget): PetLoadout {
  if (!isPetLoadoutSlotIndex(fromIndex)) {
    return loadout
  }

  if (target.kind === 'bar') {
    const firstEmpty = firstEmptyPetLoadoutSlotIndex(loadout)
    if (firstEmpty === null || loadout[fromIndex] === null) {
      return loadout
    }
    return moveLoadoutPetToSlot(loadout, fromIndex, firstEmpty)
  }

  const toIndex = target.slotIndex
  if (!isPetLoadoutSlotIndex(toIndex)) {
    return loadout
  }

  if (loadout[toIndex] === null) {
    return moveLoadoutPetToSlot(loadout, fromIndex, toIndex)
  }

  return swapSlots(loadout, fromIndex, toIndex)
}

export function applyPetLoadoutDrop(
  loadout: PetLoadout,
  drag: PetDragPayload,
  target: PetLoadoutDropTarget,
): PetLoadout {
  const base = loadout ?? createEmptyPetLoadout()

  if (drag.source === 'roster') {
    if (target.kind === 'bar') {
      const firstEmpty = firstEmptyPetLoadoutSlotIndex(base)
      if (firstEmpty === null) {
        return base
      }
      return assignAtSlot(base, drag.petId, firstEmpty)
    }
    return assignAtSlot(base, drag.petId, target.slotIndex)
  }

  return placeLoadoutPet(base, drag.slotIndex, target)
}