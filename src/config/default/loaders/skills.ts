import skillsYaml from '../yaml/skills.yaml?raw'
import { parseSkillsConfig } from '@/lib/skills/parseSkillsConfig'
import type { Skill } from '@/types/skills/skill'

export const defaultSkillsConfig = parseSkillsConfig(skillsYaml)

export const defaultSkillsById: Record<string, Skill> = Object.fromEntries(
  defaultSkillsConfig.skills.map((skill) => [skill.id, skill]),
)