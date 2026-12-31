import { findPetCollectAbility } from '@/lib/pets/findPetCollectAbility'
import type { Pet } from '@/types/pets/pet'
import type { ActivePetCollectTasksByPetId } from '@/types/pets/petsState'
import type { PetLoadout } from '@/types/pets/petLoadout'

export function sanitizeActiveCollectTasks(
  tasksByPetId: unknown,
  loadout: PetLoadout,
  petsById: Readonly<Record<string, Pet>>,
): ActivePetCollectTasksByPetId {
  if (typeof tasksByPetId !== 'object' || tasksByPetId === null) {
    return {}
  }

  const slottedPetIds = new Set(loadout.filter((petId): petId is string => petId !== null))
  const next: ActivePetCollectTasksByPetId = {}

  for (const [petId, rawTask] of Object.entries(tasksByPetId)) {
    if (!slottedPetIds.has(petId) || typeof rawTask !== 'object' || rawTask === null) {
      continue
    }

    const task = rawTask as Record<string, unknown>
    const pet = petsById[petId]
    if (
      !pet ||
      task.petId !== petId ||
      typeof task.abilityId !== 'string' ||
      typeof task.taskStartedAtMs !== 'number' ||
      !Number.isFinite(task.taskStartedAtMs) ||
      typeof task.cycleStartedAtMs !== 'number' ||
      !Number.isFinite(task.cycleStartedAtMs)
    ) {
      continue
    }

    if (!findPetCollectAbility(pet, task.abilityId)) {
      continue
    }

    next[petId] = {
      petId,
      abilityId: task.abilityId,
      taskStartedAtMs: task.taskStartedAtMs,
      cycleStartedAtMs: task.cycleStartedAtMs,
    }
  }

  return next
}