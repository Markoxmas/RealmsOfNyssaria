import type { CharacterClassId } from '@/types/character/characterClassId'
import type { SkillTreeNode } from '@/types/skills/skillTreeNode'

export type SkillTree = {
  id: string
  classId: CharacterClassId
  name: string
  description: string
  nodes: SkillTreeNode[]
}
