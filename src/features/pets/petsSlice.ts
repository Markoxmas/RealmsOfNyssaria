import { createSlice, type PayloadAction } from '@reduxjs/toolkit'
import { defaultPetsById } from '@/config/default/loaders/pets'
import { applyPetLoadoutDrop } from '@/lib/pets/applyPetLoadoutDrop'
import type { PetLoadoutDropTarget } from '@/lib/pets/applyPetLoadoutDrop'
import { createInitialPetsState } from '@/lib/pets/createInitialPetsState'
import type { Pet } from '@/types/pets/pet'
import type { PetDragPayload } from '@/types/pets/petDragPayload'
import type { PetLoadout } from '@/types/pets/petLoadout'
import type { PetsState } from '@/types/pets/petsState'

const initialState: PetsState = createInitialPetsState()

const petsSlice = createSlice({
  name: 'pets',
  initialState,
  reducers: {
    petUnlocked(state, action: PayloadAction<{ petId: string }>) {
      const { petId } = action.payload
      if (!defaultPetsById[petId] || state.ownedPetIds.includes(petId)) {
        return
      }

      state.ownedPetIds.push(petId)
    },
    petLoadoutDropped(
      state,
      action: PayloadAction<{ drag: PetDragPayload; target: PetLoadoutDropTarget }>,
    ) {
      const { drag, target } = action.payload
      const petId = drag.petId
      if (!defaultPetsById[petId] || !state.ownedPetIds.includes(petId)) {
        return
      }

      state.loadout = applyPetLoadoutDrop(state.loadout, drag, target)
    },
  },
})

export const { petUnlocked, petLoadoutDropped } = petsSlice.actions

export const selectOwnedPetIds = (state: { pets: PetsState }): string[] => state.pets.ownedPetIds

export const selectPetLoadout = (state: { pets: PetsState }): PetLoadout => state.pets.loadout

export function selectOwnedPets(state: { pets: PetsState }): Pet[] {
  return state.pets.ownedPetIds
    .map((petId) => defaultPetsById[petId])
    .filter((pet): pet is Pet => pet !== undefined)
}

export default petsSlice.reducer