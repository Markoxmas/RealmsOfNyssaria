import type { CharacterStatBonus } from '@/types/character/characterStatBonus'
import type { SkillTreeNodeRequirement } from '@/types/skills/skillTreeNodeRequirement'

export type SkillTreeStatBonusNode = {
  id: string
  row: number
  column: number
  maxRanks: number
  type: 'stat-bonus'
  name: string
  icon: string
  description: string
  statBonuses: CharacterStatBonus[]
  requires: SkillTreeNodeRequirement[]
}
