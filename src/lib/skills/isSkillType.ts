import { skillTypeValues } from '@/lib/skills/skillTypeValues'
import type { SkillType } from '@/types/skills/skillType'

const types: ReadonlySet<string> = new Set(skillTypeValues)

export function isSkillType(value: unknown): value is SkillType {
  return typeof value === 'string' && types.has(value)
}