import { getSkillTreeNodeRank } from '@/lib/skills/getSkillTreeNodeRank'
import type { SkillTree } from '@/types/skills/skillTree'
import type { SkillTreeNode } from '@/types/skills/skillTreeNode'
import type { SkillTreeRanks } from '@/types/skills/skillTreeRanks'

export function getUnmetSkillTreeRequirementLabels(args: {
  node: SkillTreeNode
  tree: SkillTree
  ranks: SkillTreeRanks
  skillNameByNodeId: Record<string, string>
}): string[] {
  const labels: string[] = []

  for (const requirement of args.node.requires) {
    if (getSkillTreeNodeRank(args.ranks, requirement.nodeId) >= requirement.points) {
      continue
    }

    const requiredNode = args.tree.nodes.find((entry) => entry.id === requirement.nodeId)
    if (!requiredNode) {
      continue
    }

    const name = args.skillNameByNodeId[requiredNode.id] ?? requiredNode.id
    labels.push(requirement.points === 1 ? name : `${requirement.points} points in ${name}`)
  }

  return labels
}
