import { describe, expect, it } from 'vitest'
import { defaultSkillTreesConfig } from '@/config/default/loaders/skillTrees'
import {
  getSkillTreeGridMetrics,
  getSkillTreeNodeOffset,
  skillTreeColumnGapPx,
  skillTreeNodeSizePx,
} from '@/lib/skills/skillTreeLayout'

describe('getSkillTreeGridMetrics', () => {
  it('sizes the warrior tree from its min and max columns and rows', () => {
    const tree = defaultSkillTreesConfig.skillTrees[0]
    expect(tree).toBeDefined()

    const metrics = getSkillTreeGridMetrics(tree!)
    expect(metrics.minColumn).toBe(1)
    expect(metrics.maxColumn).toBe(4)
    expect(metrics.maxRow).toBe(4)
    expect(metrics.widthPx).toBe(4 * skillTreeNodeSizePx + 3 * skillTreeColumnGapPx)
  })
})

describe('getSkillTreeNodeOffset', () => {
  it('places the root node on the first row using the tree min column', () => {
    const tree = defaultSkillTreesConfig.skillTrees[0]
    const root = tree?.nodes.find((node) => node.id === 'warrior-crushing-blow')
    expect(root).toBeDefined()

    expect(getSkillTreeNodeOffset(root!, 1)).toEqual({
      left: skillTreeNodeSizePx + skillTreeColumnGapPx,
      top: 0,
    })
  })
})
