import type { ActivePetBuffAbilityKey } from '@/types/pets/activePetBuffAbilityKey'
import type { PetLoadout } from '@/types/pets/petLoadout'

export type PetsState = {
  /** Pet config ids the player has unlocked (shop, quest, etc.). */
  ownedPetIds: string[]
  /** Up to three active companion slots (drag from roster). */
  loadout: PetLoadout
  /** Buff abilities the player has activated from slotted pets. */
  activeBuffAbilityKeys: ActivePetBuffAbilityKey[]
}