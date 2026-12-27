import type { Skill } from '@/types/skills/skill'
import type { SkillTreeNode } from '@/types/skills/skillTreeNode'

/** Player-facing name for a tree node: skill name, upgraded skill name, or stat-bonus name. */
export function getSkillTreeNodeDisplayName(
  node: SkillTreeNode,
  skillsById: Record<string, Skill>,
): string {
  if (node.type === 'stat-bonus') {
    return node.name
  }

  const skillId = node.type === 'learn-skill' ? node.skillId : node.replacesSkillId
  return skillsById[skillId]?.name ?? skillId
}
