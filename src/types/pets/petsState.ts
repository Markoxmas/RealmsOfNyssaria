import type { ActivePetBuffAbilityKey } from '@/types/pets/activePetBuffAbilityKey'
import type { ActivePetCollectTask } from '@/types/pets/activePetCollectTask'
import type { PetLoadout } from '@/types/pets/petLoadout'

export type ActivePetCollectTasksByPetId = Record<string, ActivePetCollectTask>

export type PendingPetCollectLoot = Record<string, number>

export type PetsState = {
  /** Pet config ids the player has unlocked (shop, quest, etc.). */
  ownedPetIds: string[]
  /** Up to three active companion slots (drag from roster). */
  loadout: PetLoadout
  /** Buff abilities the player has activated from slotted pets. */
  activeBuffAbilityKeys: ActivePetBuffAbilityKey[]
  /** At most one gather task per pet id. */
  activeCollectTasksByPetId: ActivePetCollectTasksByPetId
  /** Items rolled but not yet claimed into inventory. */
  pendingCollectLoot: PendingPetCollectLoot
}