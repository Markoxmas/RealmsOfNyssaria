import { SkillTreeConnectors } from '@/components/skills/SkillTreeConnectors'
import { SkillTreeNodeButton } from '@/components/skills/SkillTreeNodeButton'
import { defaultSkillsById } from '@/config/default/loaders/skills'
import { canLearnSkillTreeNode } from '@/lib/skills/canLearnSkillTreeNode'
import { getSkillTreeNodeDisplaySkillId } from '@/lib/skills/getSkillTreeNodeDisplaySkillId'
import { getSkillTreeNodeRank } from '@/lib/skills/getSkillTreeNodeRank'
import { getUnmetSkillTreeRequirementLabels } from '@/lib/skills/getUnmetSkillTreeRequirementLabels'
import {
  getSkillTreeGridMetrics,
  getSkillTreeNodeOffset,
} from '@/lib/skills/skillTreeLayout'
import type { SkillTree } from '@/types/skills/skillTree'
import type { SkillTreeRanks } from '@/types/skills/skillTreeRanks'

type SkillTreeGraphProps = {
  tree: SkillTree
  ranks: SkillTreeRanks
  unspentPoints: number
  onLearnNode: (nodeId: string) => void
}

export function SkillTreeGraph({
  tree,
  ranks,
  unspentPoints,
  onLearnNode,
}: SkillTreeGraphProps) {
  const metrics = getSkillTreeGridMetrics(tree)
  const skillNameByNodeId: Record<string, string> = {}
  for (const node of tree.nodes) {
    const skill = defaultSkillsById[getSkillTreeNodeDisplaySkillId(node)]
    if (skill) {
      skillNameByNodeId[node.id] = skill.name
    }
  }

  return (
    <div className="overflow-x-auto pb-2">
      <div
        className="relative mx-auto"
        style={{ width: metrics.widthPx, height: metrics.heightPx }}
      >
        <SkillTreeConnectors
          tree={tree}
          minColumn={metrics.minColumn}
          widthPx={metrics.widthPx}
          heightPx={metrics.heightPx}
        />
        {tree.nodes.map((node) => {
          const skill = defaultSkillsById[getSkillTreeNodeDisplaySkillId(node)]
          if (!skill) {
            return null
          }

          const offset = getSkillTreeNodeOffset(node, metrics.minColumn)
          const rank = getSkillTreeNodeRank(ranks, node.id)
          const learned = rank >= 1
          const available = canLearnSkillTreeNode({ node, ranks, unspentPoints })
          const unmetLabels = getUnmetSkillTreeRequirementLabels({
            node,
            tree,
            ranks,
            skillNameByNodeId,
          })
          const requirementText =
            unmetLabels.length > 0 ? `Requires ${unmetLabels.join(', ')}` : undefined

          return (
            <div
              key={node.id}
              className="absolute"
              style={{ left: offset.left, top: offset.top }}
            >
              <SkillTreeNodeButton
                skill={skill}
                rank={rank}
                learned={learned}
                available={available}
                requirementText={requirementText}
                upgradeDescription={node.type === 'upgrade-skill' ? node.description : undefined}
                onLearn={() => onLearnNode(node.id)}
              />
            </div>
          )
        })}
      </div>
    </div>
  )
}
