import type { Skill } from '@/types/skills/skill'

/** Whether this skill's enemy DoT or debuff should slide to the next kill in a queue chain. */
export function isSkillTransferToNextTarget(skill: Skill | undefined): boolean {
  if (!skill) {
    return false
  }

  if (skill.skillType === 'dot') {
    return skill.transferToNextTarget === true
  }

  return skill.skillType === 'buff' && skill.affected === 'enemy' && skill.transferToNextTarget === true
}