import type { ActivePetCollectTasksByPetId } from '@/types/pets/petsState'
import type { PetLoadout } from '@/types/pets/petLoadout'

export function filterActiveCollectTasksForLoadout(
  tasksByPetId: ActivePetCollectTasksByPetId,
  loadout: PetLoadout,
): ActivePetCollectTasksByPetId {
  const slottedPetIds = new Set(loadout.filter((petId): petId is string => petId !== null))
  const next: ActivePetCollectTasksByPetId = {}

  for (const [petId, task] of Object.entries(tasksByPetId)) {
    if (slottedPetIds.has(petId)) {
      next[petId] = task
    }
  }

  return next
}