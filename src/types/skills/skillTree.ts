import type { CharacterClassId } from '@/types/character/characterClassId'
import type { CharacterSubclassId } from '@/types/character/characterSubclassId'
import type { SkillTreeNode } from '@/types/skills/skillTreeNode'

export type SkillTree = {
  id: string
  classId: CharacterClassId
  subclassId: CharacterSubclassId
  name: string
  description: string
  nodes: SkillTreeNode[]
}
