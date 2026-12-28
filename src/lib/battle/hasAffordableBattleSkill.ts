import { isUsableBattleSkill } from '@/lib/skills/isUsableBattleSkill'
import type { Skill } from '@/types/skills/skill'
import type { SkillLoadout } from '@/types/skills/skillLoadout'

/** True when at least one loadout skill costs no more than the current resource pool. */
export function hasAffordableBattleSkill(args: {
  loadout: SkillLoadout
  skillsById: Record<string, Skill>
  resource: number
  maxResource: number
}): boolean {
  if (args.maxResource <= 0) {
    return true
  }

  for (const skillId of args.loadout) {
    if (skillId === null) {
      continue
    }

    const skill = args.skillsById[skillId]
    if (!skill || !isUsableBattleSkill(skill)) {
      continue
    }

    if (args.resource >= skill.resourceCost) {
      return true
    }
  }

  return false
}