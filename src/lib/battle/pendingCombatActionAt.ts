import type { BattleActorRuntime } from '@/types/battle/battleActorRuntime'

/** Pending damage time, or infinity when the actor has nothing queued. */
export function pendingCombatActionAt(actor: BattleActorRuntime): number {
  return actor.pendingDamageAt ?? Number.POSITIVE_INFINITY
}
