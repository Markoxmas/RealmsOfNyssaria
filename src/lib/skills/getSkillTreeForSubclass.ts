import type { CharacterClassId } from '@/types/character/characterClassId'
import type { CharacterSubclassId } from '@/types/character/characterSubclassId'
import type { SkillTree } from '@/types/skills/skillTree'

export function getSkillTreeForSubclass(
  trees: readonly SkillTree[],
  classId: CharacterClassId,
  subclassId: CharacterSubclassId,
): SkillTree | undefined {
  return trees.find((tree) => tree.classId === classId && tree.subclassId === subclassId)
}
