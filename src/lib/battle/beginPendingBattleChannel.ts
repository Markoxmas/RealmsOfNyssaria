import { clearBattleActorPendingAction } from '@/lib/battle/clearBattleActorPendingAction'
import { getDotTickAtMs } from '@/lib/battle/getDotTickAtMs'
import type { BattleActorRuntime } from '@/types/battle/battleActorRuntime'

/** After a channel starts, queue the first damage tick. */
export function beginPendingBattleChannel(actor: BattleActorRuntime): void {
  const skill = actor.pendingSkill
  const startedAt = actor.pendingSkillStartedAt
  if (!skill || skill.skillType !== 'channeling-spell' || startedAt === null) {
    clearBattleActorPendingAction(actor)
    return
  }

  actor.pendingPhase = 'channelTick'
  actor.pendingChannelTickIndex = 1
  actor.pendingDamageAt = getDotTickAtMs({
    appliedAt: startedAt,
    duration: skill.duration,
    tickCount: skill.tickCount,
    tickIndex: 1,
  })
}
