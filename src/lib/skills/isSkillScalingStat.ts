import type { SkillScalingStat } from '@/types/skills/skillScalingStat'

const scalingStats: ReadonlySet<string> = new Set(['str', 'dex', 'int'])

export function isSkillScalingStat(value: unknown): value is SkillScalingStat {
  return typeof value === 'string' && scalingStats.has(value)
}