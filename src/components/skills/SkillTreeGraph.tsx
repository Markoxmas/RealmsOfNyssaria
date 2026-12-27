import { SkillTreeConnectors } from '@/components/skills/SkillTreeConnectors'
import { SkillTreeNodeButton } from '@/components/skills/SkillTreeNodeButton'
import { SkillTreeStatBonusNodeButton } from '@/components/skills/SkillTreeStatBonusNodeButton'
import { defaultSkillsById } from '@/config/default/loaders/skills'
import { canLearnSkillTreeNode } from '@/lib/skills/canLearnSkillTreeNode'
import { getSkillTreeNodeDisplayName } from '@/lib/skills/getSkillTreeNodeDisplayName'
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
    skillNameByNodeId[node.id] = getSkillTreeNodeDisplayName(node, defaultSkillsById)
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

          if (node.type === 'stat-bonus') {
            return (
              <div
                key={node.id}
                className="absolute"
                style={{ left: offset.left, top: offset.top }}
              >
                <SkillTreeStatBonusNodeButton
                  name={node.name}
                  icon={node.icon}
                  description={node.description}
                  rank={rank}
                  maxRanks={node.maxRanks}
                  learned={learned}
                  available={available}
                  statBonuses={node.statBonuses}
                  requirementText={requirementText}
                  onLearn={() => onLearnNode(node.id)}
                />
              </div>
            )
          }

          const displaySkillId = getSkillTreeNodeDisplaySkillId(node)
          const skill = displaySkillId ? defaultSkillsById[displaySkillId] : undefined
          if (!skill) {
            return null
          }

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
