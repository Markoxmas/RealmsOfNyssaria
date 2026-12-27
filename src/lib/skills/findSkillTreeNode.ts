import type { SkillTree } from '@/types/skills/skillTree'
import type { SkillTreeNode } from '@/types/skills/skillTreeNode'

export function findSkillTreeNode(
  trees: readonly SkillTree[],
  nodeId: string,
): SkillTreeNode | undefined {
  for (const tree of trees) {
    const node = tree.nodes.find((entry) => entry.id === nodeId)
    if (node) {
      return node
    }
  }

  return undefined
}
