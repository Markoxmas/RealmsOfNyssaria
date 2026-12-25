import { clearBattleActorPendingAction } from '@/lib/battle/clearBattleActorPendingAction'
import type { BattleActorRuntime } from '@/types/battle/battleActorRuntime'

/** After a cast-start event, queue the matching damage landing at cast end. */
export function beginPendingBattleCast(actor: BattleActorRuntime): void {
  const skill = actor.pendingSkill
  const startedAt = actor.pendingSkillStartedAt
  if (!skill || startedAt === null) {
    clearBattleActorPendingAction(actor)
    return
  }

  actor.pendingPhase = 'hit'
  actor.pendingDamageAt = startedAt + skill.duration
}
