import { calculateSkillBaseDamage } from '@/lib/battle/calculateSkillBaseDamage'
import { getSkillScalingStatValue } from '@/lib/battle/getSkillScalingStatValue'
import type { BattleActorRuntime } from '@/types/battle/battleActorRuntime'
import type { Skill } from '@/types/skills/skill'

/** Base skill damage for the actor, or 0 when the skill is not a direct hit. */
export function calculateActorSkillBaseDamage(actor: BattleActorRuntime, skill: Skill): number {
  if (
    skill.skillType !== 'casting-spell' &&
    skill.skillType !== 'physical-attack' &&
    skill.skillType !== 'dot' &&
    skill.skillType !== 'channeling-spell'
  ) {
    return 0
  }

  return calculateSkillBaseDamage(
    skill,
    getSkillScalingStatValue(actor.combatant, skill.scalingStat),
  )
}
