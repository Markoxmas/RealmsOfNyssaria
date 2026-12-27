import type { Skill } from '@/types/skills/skill'

export function pickSkillsById(
  skillsById: Readonly<Record<string, Skill>>,
  skillIds: ReadonlySet<string>,
): Record<string, Skill> {
  const next: Record<string, Skill> = {}
  for (const skillId of skillIds) {
    const skill = skillsById[skillId]
    if (skill) {
      next[skillId] = skill
    }
  }
  return next
}
