import type { SkillTreeRanks } from '@/types/skills/skillTreeRanks'

export function getSkillTreeNodeRank(ranks: SkillTreeRanks, nodeId: string): number {
  return ranks[nodeId] ?? 0
}
