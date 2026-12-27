import type { CharacterClassId } from '@/types/character/characterClassId'
import type { SkillTree } from '@/types/skills/skillTree'

export function getSkillTreesForClass(
  trees: readonly SkillTree[],
  classId: CharacterClassId,
): SkillTree[] {
  return trees.filter((tree) => tree.classId === classId)
}
