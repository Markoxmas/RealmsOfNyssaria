import { isUsableBattleSkill } from '@/lib/skills/isUsableBattleSkill'
import type { Skill } from '@/types/skills/skill'
import type { SkillLoadout } from '@/types/skills/skillLoadout'

/** True when at least one loadout slot holds a casting spell, physical attack, or DoT. */
export function combatantHasUsableBattleSkills(
  loadout: SkillLoadout,
  skillsById: Record<string, Skill>,
): boolean {
  for (const skillId of loadout) {
    if (skillId === null) {
      continue
    }

    const skill = skillsById[skillId]
    if (skill && isUsableBattleSkill(skill)) {
      return true
    }
  }

  return false
}
