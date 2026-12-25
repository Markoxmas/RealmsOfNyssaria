import { getEarliestBattleSkillReadyAt } from '@/lib/battle/getEarliestBattleSkillReadyAt'
import { selectPriorityBattleSkill } from '@/lib/battle/selectPriorityBattleSkill'
import type { BattleActorRuntime } from '@/types/battle/battleActorRuntime'
import type { Skill } from '@/types/skills/skill'

/**
 * Queues the actor's next damage landing.
 * Skills start as soon as GCD, cast busy time, and cooldowns allow; auto-attacks keep `speed`.
 */
export function scheduleNextCombatAction(args: {
  actor: BattleActorRuntime
  nowMs: number
  skillsById: Record<string, Skill>
  globalCooldownMs: number
}): void {
  const { actor } = args

  if (actor.hp <= 0) {
    actor.pendingDamageAt = null
    actor.pendingSkill = null
    actor.pendingPhase = null
    actor.pendingSkillStartedAt = null
    return
  }

  if (!actor.usesSkills) {
    actor.pendingSkill = null
    actor.pendingPhase = 'hit'
    actor.pendingSkillStartedAt = null
    actor.pendingDamageAt = actor.nextAutoAttackAt
    return
  }

  let actionAt = Math.max(args.nowMs, actor.busyUntil, actor.gcdReadyAt)
  let skill = selectPriorityBattleSkill({
    loadout: actor.combatant.skillLoadout,
    skillsById: args.skillsById,
    skillReadyAtById: actor.skillReadyAtById,
    nowMs: actionAt,
  })

  if (!skill) {
    const earliestReadyAt = getEarliestBattleSkillReadyAt({
      loadout: actor.combatant.skillLoadout,
      skillsById: args.skillsById,
      skillReadyAtById: actor.skillReadyAtById,
    })

    if (earliestReadyAt === null) {
      actor.pendingDamageAt = null
      actor.pendingSkill = null
      actor.pendingPhase = null
      actor.pendingSkillStartedAt = null
      return
    }

    actionAt = Math.max(actionAt, earliestReadyAt)
    skill = selectPriorityBattleSkill({
      loadout: actor.combatant.skillLoadout,
      skillsById: args.skillsById,
      skillReadyAtById: actor.skillReadyAtById,
      nowMs: actionAt,
    })
  }

  if (!skill) {
    actor.pendingDamageAt = null
    actor.pendingSkill = null
    actor.pendingPhase = null
    actor.pendingSkillStartedAt = null
    return
  }

  actor.skillReadyAtById[skill.id] = actionAt + skill.cooldown
  actor.pendingSkill = skill
  actor.pendingSkillStartedAt = actionAt

  if (skill.skillType === 'physical-attack') {
    actor.busyUntil = actionAt
    actor.gcdReadyAt = actionAt + args.globalCooldownMs
    actor.pendingPhase = 'hit'
    actor.pendingDamageAt = actionAt
    return
  }

  actor.busyUntil = actionAt + skill.duration
  actor.pendingPhase = 'castStart'
  actor.pendingDamageAt = actionAt
}
