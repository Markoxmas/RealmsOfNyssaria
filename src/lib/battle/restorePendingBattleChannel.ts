import { getDotTickAtMs } from '@/lib/battle/getDotTickAtMs'
import type { ActiveBattleChannel } from '@/types/battle/activeBattleChannel'
import type { BattleActorRuntime } from '@/types/battle/battleActorRuntime'
import type { Skill } from '@/types/skills/skill'

/** Re-queues remaining channel ticks when a fight is resumed mid-channel. */
export function restorePendingBattleChannel(args: {
  actor: BattleActorRuntime
  channel: ActiveBattleChannel
  skillsById: Record<string, Skill>
}): void {
  const skill = args.skillsById[args.channel.skillId]
  if (!skill || skill.skillType !== 'channeling-spell') {
    return
  }

  args.actor.pendingSkill = skill
  args.actor.pendingSkillStartedAt = args.channel.startedAt
  args.actor.pendingPhase = 'channelTick'
  args.actor.pendingChannelTickIndex = args.channel.nextTickIndex
  args.actor.pendingDamageAt = getDotTickAtMs({
    appliedAt: args.channel.startedAt,
    duration: args.channel.duration,
    tickCount: args.channel.tickCount,
    tickIndex: args.channel.nextTickIndex,
  })
  args.actor.busyUntil = Math.max(args.actor.busyUntil, args.channel.endsAt)
}
