import type { BattleActorRuntime } from '@/types/battle/battleActorRuntime'
import type { Skill } from '@/types/skills/skill'

/** Starts cooldown, GCD, and cast busy time when a skill actually begins. */
export function commitBattleSkillUse(args: {
  actor: BattleActorRuntime
  skill: Skill
  at: number
  globalCooldownMs: number
}): void {
  args.actor.skillReadyAtById[args.skill.id] = args.at + args.skill.cooldown

  if (
    args.skill.skillType === 'physical-attack' ||
    args.skill.skillType === 'dot' ||
    args.skill.skillType === 'buff'
  ) {
    args.actor.busyUntil = args.at
    args.actor.gcdReadyAt = args.at + args.globalCooldownMs
    return
  }

  if (
    args.skill.skillType === 'casting-spell' ||
    args.skill.skillType === 'channeling-spell'
  ) {
    args.actor.busyUntil = args.at + args.skill.duration
  }
}
