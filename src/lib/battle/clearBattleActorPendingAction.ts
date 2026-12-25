import type { BattleActorRuntime } from '@/types/battle/battleActorRuntime'

/** Drops a queued cast or hit, used when the actor dies mid-action. */
export function clearBattleActorPendingAction(actor: BattleActorRuntime): void {
  actor.pendingDamageAt = null
  actor.pendingSkill = null
  actor.pendingPhase = null
  actor.pendingSkillStartedAt = null
  actor.pendingChannelTickIndex = null
}
