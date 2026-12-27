import {
  getSkillTreeNodeCenter,
  skillTreeNodeSizePx,
  skillTreeRowGapPx,
} from '@/lib/skills/skillTreeLayout'
import type { SkillTreeNode } from '@/types/skills/skillTreeNode'

/** Elbow path from parent to child. The horizontal jog sits in the gap above the child row. */
export function getSkillTreeConnectorPath(
  fromNode: SkillTreeNode,
  toNode: SkillTreeNode,
  minColumn: number,
): string {
  const from = getSkillTreeNodeCenter(fromNode, minColumn)
  const to = getSkillTreeNodeCenter(toNode, minColumn)
  const startY = from.y + skillTreeNodeSizePx / 2
  const endY = to.y - skillTreeNodeSizePx / 2
  const midY = endY - skillTreeRowGapPx / 2

  return `M ${from.x} ${startY} L ${from.x} ${midY} L ${to.x} ${midY} L ${to.x} ${endY}`
}
