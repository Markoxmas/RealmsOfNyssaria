import type { SkillTree } from '@/types/skills/skillTree'
import type { SkillTreeNode } from '@/types/skills/skillTreeNode'

export const skillTreeNodeSizePx = 56
export const skillTreeColumnGapPx = 52
export const skillTreeRowGapPx = 48

export type SkillTreeGridMetrics = {
  minColumn: number
  maxColumn: number
  maxRow: number
  widthPx: number
  heightPx: number
}

export function getSkillTreeGridMetrics(tree: SkillTree): SkillTreeGridMetrics {
  const columns = tree.nodes.map((node) => node.column)
  const rows = tree.nodes.map((node) => node.row)
  const minColumn = Math.min(...columns)
  const maxColumn = Math.max(...columns)
  const maxRow = Math.max(...rows)
  const columnCount = maxColumn - minColumn + 1

  return {
    minColumn,
    maxColumn,
    maxRow,
    widthPx: columnCount * skillTreeNodeSizePx + (columnCount - 1) * skillTreeColumnGapPx,
    heightPx: maxRow * skillTreeNodeSizePx + (maxRow - 1) * skillTreeRowGapPx,
  }
}

export function getSkillTreeNodeOffset(
  node: SkillTreeNode,
  minColumn: number,
): { left: number; top: number } {
  return {
    left: (node.column - minColumn) * (skillTreeNodeSizePx + skillTreeColumnGapPx),
    top: (node.row - 1) * (skillTreeNodeSizePx + skillTreeRowGapPx),
  }
}

export function getSkillTreeNodeCenter(
  node: SkillTreeNode,
  minColumn: number,
): { x: number; y: number } {
  const offset = getSkillTreeNodeOffset(node, minColumn)
  return {
    x: offset.left + skillTreeNodeSizePx / 2,
    y: offset.top + skillTreeNodeSizePx / 2,
  }
}
