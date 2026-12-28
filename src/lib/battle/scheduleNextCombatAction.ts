import { getActiveBuffExpiresAtBySkillId } from '@/lib/battle/getActiveBuffExpiresAtBySkillId'
import { getActiveDotExpiresAtBySkillId } from '@/lib/battle/getActiveDotExpiresAtBySkillId'
import { getEarliestBattleSkillReadyAt } from '@/lib/battle/getEarliestBattleSkillReadyAt'
import { hasAffordableBattleSkill } from '@/lib/battle/hasAffordableBattleSkill'
import { selectPriorityBattleSkill } from '@/lib/battle/selectPriorityBattleSkill'
import type { ActiveBattleBuff } from '@/types/battle/activeBattleBuff'
import type { ActiveBattleDot } from '@/types/battle/activeBattleDot'
import type { BattleActorRuntime } from '@/types/battle/battleActorRuntime'
import type { BattleAttacker } from '@/types/battle/battleAttacker'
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
  activeDots?: ActiveBattleDot[]
  activeBuffs?: ActiveBattleBuff[]
  source?: BattleAttacker
}): void {
  const { actor } = args

  if (actor.hp <= 0) {
    actor.pendingDamageAt = null
    actor.pendingSkill = null
    actor.pendingPhase = null
    actor.pendingSkillStartedAt = null
    actor.pendingChannelTickIndex = null
    return
  }

  if (!actor.usesSkills) {
    actor.pendingSkill = null
    actor.pendingPhase = 'hit'
    actor.pendingSkillStartedAt = null
    actor.pendingChannelTickIndex = null
    actor.pendingDamageAt = actor.nextAutoAttackAt
    return
  }

  let actionAt = Math.max(args.nowMs, actor.busyUntil, actor.gcdReadyAt)
  const activeDotExpiresAtBySkillId =
    args.activeDots && args.source
      ? getActiveDotExpiresAtBySkillId({
          dots: args.activeDots,
          source: args.source,
          nowMs: actionAt,
        })
      : undefined
  const activeBuffExpiresAtBySkillId =
    args.activeBuffs && args.source
      ? getActiveBuffExpiresAtBySkillId({
          buffs: args.activeBuffs,
          source: args.source,
          nowMs: actionAt,
        })
      : undefined
  let skill = selectPriorityBattleSkill({
    loadout: actor.combatant.skillLoadout,
    skillsById: args.skillsById,
    skillReadyAtById: actor.skillReadyAtById,
    nowMs: actionAt,
    activeDotExpiresAtBySkillId,
    activeBuffExpiresAtBySkillId,
    resource: actor.resource,
    maxResource: actor.maxResource,
  })

  if (!skill) {
    const earliestReadyAt = getEarliestBattleSkillReadyAt({
      loadout: actor.combatant.skillLoadout,
      skillsById: args.skillsById,
      skillReadyAtById: actor.skillReadyAtById,
      activeDotExpiresAtBySkillId,
      activeBuffExpiresAtBySkillId,
    })

    if (earliestReadyAt === null) {
      actor.pendingDamageAt = null
      actor.pendingSkill = null
      actor.pendingPhase = null
      actor.pendingSkillStartedAt = null
      actor.pendingChannelTickIndex = null
      return
    }

    actionAt = Math.max(actionAt, earliestReadyAt)
    const readyDotExpiresAtBySkillId =
      args.activeDots && args.source
        ? getActiveDotExpiresAtBySkillId({
            dots: args.activeDots,
            source: args.source,
            nowMs: actionAt,
          })
        : undefined
    const readyBuffExpiresAtBySkillId =
      args.activeBuffs && args.source
        ? getActiveBuffExpiresAtBySkillId({
            buffs: args.activeBuffs,
            source: args.source,
            nowMs: actionAt,
          })
        : undefined
    skill = selectPriorityBattleSkill({
      loadout: actor.combatant.skillLoadout,
      skillsById: args.skillsById,
      skillReadyAtById: actor.skillReadyAtById,
      nowMs: actionAt,
      activeDotExpiresAtBySkillId: readyDotExpiresAtBySkillId,
      activeBuffExpiresAtBySkillId: readyBuffExpiresAtBySkillId,
      resource: actor.resource,
      maxResource: actor.maxResource,
    })
  }

  if (
    !skill &&
    actor.usesSkills &&
    actor.maxResource > 0 &&
    !hasAffordableBattleSkill({
      loadout: actor.combatant.skillLoadout,
      skillsById: args.skillsById,
      resource: actor.resource,
      maxResource: actor.maxResource,
    })
  ) {
    actor.pendingSkill = null
    actor.pendingPhase = 'hit'
    actor.pendingSkillStartedAt = null
    actor.pendingChannelTickIndex = null
    actor.pendingDamageAt = Math.max(actionAt, actor.nextAutoAttackAt)
    return
  }

  if (!skill) {
    actor.pendingDamageAt = null
    actor.pendingSkill = null
    actor.pendingPhase = null
    actor.pendingSkillStartedAt = null
    actor.pendingChannelTickIndex = null
    return
  }

  actor.pendingSkill = skill
  actor.pendingSkillStartedAt = actionAt
  actor.pendingChannelTickIndex = null

  if (
    skill.skillType === 'physical-attack' ||
    skill.skillType === 'dot' ||
    skill.skillType === 'buff'
  ) {
    actor.pendingPhase = 'hit'
    actor.pendingDamageAt = actionAt
    return
  }

  actor.pendingPhase = 'castStart'
  actor.pendingDamageAt = actionAt
}
