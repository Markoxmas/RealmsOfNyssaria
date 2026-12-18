import type { SkillScalingStat } from '@/types/skills/skillScalingStat'

const labels: Record<SkillScalingStat, string> = {
  str: 'STR',
  dex: 'DEX',
  int: 'INT',
}

export function formatSkillScalingStatLabel(scalingStat: SkillScalingStat): string {
  return labels[scalingStat]
}