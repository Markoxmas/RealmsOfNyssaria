import { findPetCollectAbility } from '@/lib/pets/findPetCollectAbility'
import { rollPetCollectDrop } from '@/lib/pets/rollPetCollectDrop'
import type { Pet } from '@/types/pets/pet'
import type { ActivePetCollectTasksByPetId } from '@/types/pets/petsState'
import type { PendingPetCollectLoot } from '@/types/pets/petsState'

export function advancePetCollectProgress(args: {
  activeCollectTasksByPetId: ActivePetCollectTasksByPetId
  pendingCollectLoot: PendingPetCollectLoot
  nowMs: number
  petsById: Readonly<Record<string, Pet>>
  nextRandom: () => number
}): {
  activeCollectTasksByPetId: ActivePetCollectTasksByPetId
  pendingCollectLoot: PendingPetCollectLoot
  intervalsCompleted: number
} {
  const nextTasks = { ...args.activeCollectTasksByPetId }
  const nextLoot = { ...args.pendingCollectLoot }
  let intervalsCompleted = 0

  for (const [petId, task] of Object.entries(args.activeCollectTasksByPetId)) {
    const pet = args.petsById[petId]
    if (!pet) {
      delete nextTasks[petId]
      continue
    }

    const ability = findPetCollectAbility(pet, task.abilityId)
    if (!ability || ability.intervalMs <= 0) {
      delete nextTasks[petId]
      continue
    }

    const elapsed = args.nowMs - task.cycleStartedAtMs
    const cycles = Math.floor(elapsed / ability.intervalMs)
    if (cycles <= 0) {
      continue
    }

    for (let index = 0; index < cycles; index += 1) {
      const itemId = rollPetCollectDrop(ability.drops, args.nextRandom())
      nextLoot[itemId] = (nextLoot[itemId] ?? 0) + 1
      intervalsCompleted += 1
    }

    nextTasks[petId] = {
      ...task,
      cycleStartedAtMs: task.cycleStartedAtMs + cycles * ability.intervalMs,
    }
  }

  return {
    activeCollectTasksByPetId: nextTasks,
    pendingCollectLoot: nextLoot,
    intervalsCompleted,
  }
}