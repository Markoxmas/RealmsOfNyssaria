import { getSkillTreeNodeRank } from '@/lib/skills/getSkillTreeNodeRank'
import type { SkillTreeNode } from '@/types/skills/skillTreeNode'
import type { SkillTreeRanks } from '@/types/skills/skillTreeRanks'

export function canLearnSkillTreeNode(args: {
  node: SkillTreeNode
  ranks: SkillTreeRanks
  unspentPoints: number
}): boolean {
  if (args.unspentPoints < 1) {
    return false
  }

  if (getSkillTreeNodeRank(args.ranks, args.node.id) >= args.node.maxRanks) {
    return false
  }

  return args.node.requires.every(
    (requirement) => getSkillTreeNodeRank(args.ranks, requirement.nodeId) >= requirement.points,
  )
}
