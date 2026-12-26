import type { Skill } from '@/types/skills/skill'
import type { SkillOnUseTrigger } from '@/types/skills/skillOnUseTrigger'

function isPrimarySkillWithTriggers(
  skill: Skill,
): skill is Skill & { onUseTriggers?: SkillOnUseTrigger[] } {
  return skill.skillType === 'casting-spell' || skill.skillType === 'physical-attack'
}

/** Ensures proc targets reference instant dot/buff skills with matching affected sides. */
export function validateSkillOnUseTriggers(skills: Skill[]): void {
  const skillsById = Object.fromEntries(skills.map((skill) => [skill.id, skill]))

  for (const skill of skills) {
    if (!isPrimarySkillWithTriggers(skill) || !skill.onUseTriggers?.length) {
      continue
    }

    for (let index = 0; index < skill.onUseTriggers.length; index += 1) {
      const trigger = skill.onUseTriggers[index]!
      const procSkill = skillsById[trigger.skillId]

      if (!procSkill) {
        throw new Error(
          `Skill "${skill.id}" onUseTriggers[${index}] references unknown skill "${trigger.skillId}".`,
        )
      }

      if (procSkill.skillType === 'casting-spell' || procSkill.skillType === 'channeling-spell') {
        throw new Error(
          `Skill "${skill.id}" onUseTriggers[${index}] must reference a dot or buff, not "${procSkill.skillType}".`,
        )
      }

      if (procSkill.skillType === 'physical-attack') {
        throw new Error(
          `Skill "${skill.id}" onUseTriggers[${index}] must reference a dot or buff, not a physical attack.`,
        )
      }

      if (procSkill.skillType === 'dot' && trigger.target !== 'enemy') {
        throw new Error(
          `Skill "${skill.id}" onUseTriggers[${index}] DoT procs must use target: enemy.`,
        )
      }

      if (procSkill.skillType === 'buff' && procSkill.affected !== trigger.target) {
        throw new Error(
          `Skill "${skill.id}" onUseTriggers[${index}] target "${trigger.target}" must match buff affected "${procSkill.affected}" on "${trigger.skillId}".`,
        )
      }
    }
  }
}