import { getSkillTreeNodeRank } from '@/lib/skills/getSkillTreeNodeRank'
import type { SkillTree } from '@/types/skills/skillTree'
import type { SkillTreeRanks } from '@/types/skills/skillTreeRanks'

export function getKnownSkillIdsFromSkillTrees(
  trees: readonly SkillTree[],
  ranks: SkillTreeRanks,
): Set<string> {
  const known = new Set<string>()

  for (const tree of trees) {
    for (const node of tree.nodes) {
      if (getSkillTreeNodeRank(ranks, node.id) >= 1) {
        known.add(node.skillId)
      }
    }
  }

  return known
}
