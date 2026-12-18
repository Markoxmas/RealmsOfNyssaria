import type { SkillType } from '@/types/skills/skillType'

const labels: Record<SkillType, string> = {
  'casting-spell': 'Casting spell',
  'physical-attack': 'Physical attack',
  dot: 'Damage over time',
  'channeling-spell': 'Channeling spell',
  buff: 'Buff',
}

export function formatSkillTypeLabel(skillType: SkillType): string {
  return labels[skillType]
}