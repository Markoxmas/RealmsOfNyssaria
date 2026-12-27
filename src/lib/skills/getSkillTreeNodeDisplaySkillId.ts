import type { SkillTreeNode } from '@/types/skills/skillTreeNode'

/** Icon and name skill for a tree node: learned skill, or the skill being upgraded. */
export function getSkillTreeNodeDisplaySkillId(node: SkillTreeNode): string {
  return node.type === 'learn-skill' ? node.skillId : node.replacesSkillId
}
