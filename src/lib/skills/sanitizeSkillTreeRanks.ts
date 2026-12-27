import type { SkillTree } from '@/types/skills/skillTree'
import type { SkillTreeRanks } from '@/types/skills/skillTreeRanks'

/** Drops unknown node ids and clamps ranks to each node's maxRanks. */
export function sanitizeSkillTreeRanks(
  raw: unknown,
  trees: readonly SkillTree[],
): SkillTreeRanks {
  if (typeof raw !== 'object' || raw === null) {
    return {}
  }

  const maxRanksByNodeId = new Map<string, number>()
  for (const tree of trees) {
    for (const node of tree.nodes) {
      maxRanksByNodeId.set(node.id, node.maxRanks)
    }
  }

  const next: SkillTreeRanks = {}
  for (const [nodeId, value] of Object.entries(raw as Record<string, unknown>)) {
    const maxRanks = maxRanksByNodeId.get(nodeId)
    if (maxRanks === undefined) {
      continue
    }
    if (typeof value !== 'number' || !Number.isInteger(value) || value <= 0) {
      continue
    }
    next[nodeId] = Math.min(value, maxRanks)
  }

  return next
}
