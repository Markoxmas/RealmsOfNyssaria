import { isSkillScalingStat } from '@/lib/skills/isSkillScalingStat'
import type { SkillScalingStat } from '@/types/skills/skillScalingStat'

const yamlAliases: Record<string, SkillScalingStat> = {
  STR: 'str',
  DEX: 'dex',
  INT: 'int',
  str: 'str',
  dex: 'dex',
  int: 'int',
}

export function parseSkillScalingStat(value: unknown): SkillScalingStat | null {
  if (typeof value !== 'string') {
    return null
  }

  const mapped = yamlAliases[value] ?? yamlAliases[value.toUpperCase()]
  if (mapped && isSkillScalingStat(mapped)) {
    return mapped
  }

  return null
}