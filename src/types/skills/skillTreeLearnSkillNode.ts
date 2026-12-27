import type { SkillTreeNodeRequirement } from '@/types/skills/skillTreeNodeRequirement'

export type SkillTreeLearnSkillNode = {
  id: string
  row: number
  column: number
  maxRanks: number
  type: 'learn-skill'
  skillId: string
  requires: SkillTreeNodeRequirement[]
}
