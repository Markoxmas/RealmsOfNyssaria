import type { SkillTreeNodeRequirement } from '@/types/skills/skillTreeNodeRequirement'

export type SkillTreeUpgradeSkillNode = {
  id: string
  row: number
  column: number
  maxRanks: number
  type: 'upgrade-skill'
  replacesSkillId: string
  grantsSkillId: string
  description: string
  requires: SkillTreeNodeRequirement[]
}
