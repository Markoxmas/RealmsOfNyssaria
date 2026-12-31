import { createSlice, type PayloadAction } from '@reduxjs/toolkit'
import { defaultPetsById } from '@/config/default/loaders/pets'
import { applyPetLoadoutDrop } from '@/lib/pets/applyPetLoadoutDrop'
import type { PetLoadoutDropTarget } from '@/lib/pets/applyPetLoadoutDrop'
import { createInitialPetsState } from '@/lib/pets/createInitialPetsState'
import { filterActiveCollectTasksForLoadout } from '@/lib/pets/filterActiveCollectTasksForLoadout'
import { filterActivePetBuffKeysForLoadout } from '@/lib/pets/filterActivePetBuffKeysForLoadout'
import { findPetBuffAbility } from '@/lib/pets/findPetBuffAbility'
import { findPetCollectAbility } from '@/lib/pets/findPetCollectAbility'
import { getPendingPetCollectLootTotal } from '@/lib/pets/getPendingPetCollectLootTotal'
import { removeActiveBuffsForPet } from '@/lib/pets/removeActiveBuffsForPet'
import { formatActivePetBuffAbilityKey } from '@/types/pets/activePetBuffAbilityKey'
import type { Pet } from '@/types/pets/pet'
import type { PetDragPayload } from '@/types/pets/petDragPayload'
import type { PetLoadout } from '@/types/pets/petLoadout'
import type {
  ActivePetCollectTasksByPetId,
  PendingPetCollectLoot,
  PetsState,
} from '@/types/pets/petsState'

const initialState: PetsState = createInitialPetsState()

function isPetInLoadout(loadout: PetLoadout, petId: string): boolean {
  return loadout.some((entry) => entry === petId)
}

function stopCollectForPet(state: PetsState, petId: string) {
  delete state.activeCollectTasksByPetId[petId]
}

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
      state.activeBuffAbilityKeys = filterActivePetBuffKeysForLoadout(
        state.activeBuffAbilityKeys,
        state.loadout,
      )
      state.activeCollectTasksByPetId = filterActiveCollectTasksForLoadout(
        state.activeCollectTasksByPetId,
        state.loadout,
      )
    },
    petBuffAbilityToggled(state, action: PayloadAction<{ petId: string; abilityId: string }>) {
      const { petId, abilityId } = action.payload
      const pet = defaultPetsById[petId]
      if (!pet || !state.ownedPetIds.includes(petId) || !isPetInLoadout(state.loadout, petId)) {
        return
      }

      if (!findPetBuffAbility(pet, abilityId)) {
        return
      }

      const key = formatActivePetBuffAbilityKey(petId, abilityId)
      const existingIndex = state.activeBuffAbilityKeys.indexOf(key)
      if (existingIndex >= 0) {
        state.activeBuffAbilityKeys.splice(existingIndex, 1)
        return
      }

      stopCollectForPet(state, petId)
      state.activeBuffAbilityKeys.push(key)
    },
    petCollectAbilityToggled(
      state,
      action: PayloadAction<{ petId: string; abilityId: string; nowMs: number }>,
    ) {
      const { petId, abilityId, nowMs } = action.payload
      const pet = defaultPetsById[petId]
      if (!pet || !state.ownedPetIds.includes(petId) || !isPetInLoadout(state.loadout, petId)) {
        return
      }

      if (!findPetCollectAbility(pet, abilityId)) {
        return
      }

      const existing = state.activeCollectTasksByPetId[petId]
      if (existing?.abilityId === abilityId) {
        stopCollectForPet(state, petId)
        return
      }

      state.activeBuffAbilityKeys = removeActiveBuffsForPet(state.activeBuffAbilityKeys, petId)
      state.activeCollectTasksByPetId[petId] = {
        petId,
        abilityId,
        taskStartedAtMs: nowMs,
        cycleStartedAtMs: nowMs,
      }
    },
    petCollectProgressAdvanced(
      state,
      action: PayloadAction<{
        activeCollectTasksByPetId: ActivePetCollectTasksByPetId
        pendingCollectLoot: PendingPetCollectLoot
      }>,
    ) {
      state.activeCollectTasksByPetId = action.payload.activeCollectTasksByPetId
      state.pendingCollectLoot = action.payload.pendingCollectLoot
    },
    petCollectRewardsClaimed(state, action: PayloadAction<{ nowMs: number }>) {
      const { nowMs } = action.payload
      state.pendingCollectLoot = {}

      for (const task of Object.values(state.activeCollectTasksByPetId)) {
        task.cycleStartedAtMs = nowMs
      }
    },
  },
})

export const {
  petUnlocked,
  petLoadoutDropped,
  petBuffAbilityToggled,
  petCollectAbilityToggled,
  petCollectProgressAdvanced,
  petCollectRewardsClaimed,
} = petsSlice.actions

export const selectOwnedPetIds = (state: { pets: PetsState }): string[] => state.pets.ownedPetIds

export const selectPetLoadout = (state: { pets: PetsState }): PetLoadout => state.pets.loadout

export const selectActivePetBuffAbilityKeys = (state: { pets: PetsState }): string[] =>
  state.pets.activeBuffAbilityKeys

export const selectActiveCollectTasksByPetId = (state: {
  pets: PetsState
}): ActivePetCollectTasksByPetId => state.pets.activeCollectTasksByPetId

export const selectPendingCollectLoot = (state: { pets: PetsState }): PendingPetCollectLoot =>
  state.pets.pendingCollectLoot

export const selectHasPendingCollectLoot = (state: { pets: PetsState }): boolean =>
  getPendingPetCollectLootTotal(state.pets.pendingCollectLoot) > 0

export function selectOwnedPets(state: { pets: PetsState }): Pet[] {
  return state.pets.ownedPetIds
    .map((petId) => defaultPetsById[petId])
    .filter((pet): pet is Pet => pet !== undefined)
}

export default petsSlice.reducer