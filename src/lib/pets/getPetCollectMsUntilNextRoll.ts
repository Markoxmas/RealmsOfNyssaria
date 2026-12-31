import type { ActivePetCollectTask } from '@/types/pets/activePetCollectTask'
import type { PetCollectAbility } from '@/types/pets/petCollectAbility'

export function getPetCollectMsUntilNextRoll(args: {
  task: ActivePetCollectTask
  ability: PetCollectAbility
  nowMs: number
}): number {
  const elapsed = Math.max(0, args.nowMs - args.task.cycleStartedAtMs)
  const remainder = elapsed % args.ability.intervalMs
  if (remainder === 0) {
    return args.ability.intervalMs
  }

  return args.ability.intervalMs - remainder
}