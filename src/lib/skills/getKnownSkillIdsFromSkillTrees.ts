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
      if (getSkillTreeNodeRank(ranks, node.id) < 1) {
        continue
      }

      if (node.type === 'learn-skill') {
        known.add(node.skillId)
      }
    }
  }

  for (const tree of trees) {
    for (const node of tree.nodes) {
      if (node.type !== 'upgrade-skill' || getSkillTreeNodeRank(ranks, node.id) < 1) {
        continue
      }

      known.delete(node.replacesSkillId)
      known.add(node.grantsSkillId)
    }
  }

  return known
}
