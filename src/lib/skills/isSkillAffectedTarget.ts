import type { SkillAffectedTarget } from '@/types/skills/skillAffectedTarget'

const targets: ReadonlySet<string> = new Set(['self', 'enemy'])

export function isSkillAffectedTarget(value: unknown): value is SkillAffectedTarget {
  return typeof value === 'string' && targets.has(value)
}