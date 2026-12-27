import type { SkillTreeNode } from '@/types/skills/skillTreeNode'

/** Icon and name skill for a tree node: learned skill, or the skill being upgraded. */
export function getSkillTreeNodeDisplaySkillId(node: SkillTreeNode): string | undefined {
  if (node.type === 'learn-skill') {
    return node.skillId
  }
  if (node.type === 'upgrade-skill') {
    return node.replacesSkillId
  }

  return undefined
}
