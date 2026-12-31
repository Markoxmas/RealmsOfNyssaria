import { defaultPetsConfig } from '@/config/default/loaders/pets'
import { createEmptyPetLoadout } from '@/lib/pets/createEmptyPetLoadout'
import type { PetsState } from '@/types/pets/petsState'

/** Until persistence loads a save, every configured pet is owned for testing. */
export function createInitialPetsState(): PetsState {
  return {
    ownedPetIds: defaultPetsConfig.pets.map((pet) => pet.id),
    loadout: createEmptyPetLoadout(),
    activeBuffAbilityKeys: [],
    activeCollectTasksByPetId: {},
    pendingCollectLoot: {},
  }
}