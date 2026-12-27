import { getSkillTreeConnectors } from '@/lib/skills/getSkillTreeConnectors'
import {
  getSkillTreeNodeCenter,
  skillTreeNodeSizePx,
} from '@/lib/skills/skillTreeLayout'
import type { SkillTree } from '@/types/skills/skillTree'

type SkillTreeConnectorsProps = {
  tree: SkillTree
  minColumn: number
  widthPx: number
  heightPx: number
}

export function SkillTreeConnectors({
  tree,
  minColumn,
  widthPx,
  heightPx,
}: SkillTreeConnectorsProps) {
  const nodesById = new Map(tree.nodes.map((node) => [node.id, node]))
  const connectors = getSkillTreeConnectors(tree)

  return (
    <svg
      aria-hidden="true"
      className="pointer-events-none absolute inset-0"
      width={widthPx}
      height={heightPx}
    >
      {connectors.map((connector) => {
        const fromNode = nodesById.get(connector.fromNodeId)
        const toNode = nodesById.get(connector.toNodeId)
        if (!fromNode || !toNode) {
          return null
        }

        const from = getSkillTreeNodeCenter(fromNode, minColumn)
        const to = getSkillTreeNodeCenter(toNode, minColumn)
        const startY = from.y + skillTreeNodeSizePx / 2
        const endY = to.y - skillTreeNodeSizePx / 2
        const midY = (startY + endY) / 2

        return (
          <path
            key={`${connector.fromNodeId}-${connector.toNodeId}`}
            d={`M ${from.x} ${startY} L ${from.x} ${midY} L ${to.x} ${midY} L ${to.x} ${endY}`}
            fill="none"
            stroke="rgb(180 140 70 / 0.75)"
            strokeWidth="2"
          />
        )
      })}
    </svg>
  )
}
