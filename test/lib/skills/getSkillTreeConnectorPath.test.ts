import { describe, expect, it } from 'vitest'
import { getSkillTreeConnectorPath } from '@/lib/skills/getSkillTreeConnectorPath'
import {
  getSkillTreeNodeCenter,
  skillTreeNodeSizePx,
  skillTreeRowGapPx,
} from '@/lib/skills/skillTreeLayout'
import type { SkillTreeLearnSkillNode } from '@/types/skills/skillTreeLearnSkillNode'

const parent: SkillTreeLearnSkillNode = {
  id: 'warrior-arcane-bolt',
  row: 2,
  column: 3,
  maxRanks: 1,
  type: 'learn-skill',
  skillId: 'arcane-bolt',
  requires: [],
}

const adjacentChild: SkillTreeLearnSkillNode = {
  id: 'warrior-blizzard',
  row: 3,
  column: 4,
  maxRanks: 1,
  type: 'learn-skill',
  skillId: 'blizzard',
  requires: [{ nodeId: 'warrior-arcane-bolt', points: 1 }],
}

const skipRowChild: SkillTreeLearnSkillNode = {
  id: 'warrior-arcane-bolt-ignite',
  row: 4,
  column: 4,
  maxRanks: 1,
  type: 'learn-skill',
  skillId: 'arcane-bolt',
  requires: [{ nodeId: 'warrior-arcane-bolt', points: 1 }],
}

describe('getSkillTreeConnectorPath', () => {
  it('jogs in the gap between adjacent rows', () => {
    const from = getSkillTreeNodeCenter(parent, 1)
    const to = getSkillTreeNodeCenter(adjacentChild, 1)
    const startY = from.y + skillTreeNodeSizePx / 2
    const endY = to.y - skillTreeNodeSizePx / 2
    const midY = endY - skillTreeRowGapPx / 2

    expect(getSkillTreeConnectorPath(parent, adjacentChild, 1)).toBe(
      `M ${from.x} ${startY} L ${from.x} ${midY} L ${to.x} ${midY} L ${to.x} ${endY}`,
    )
  })

  it('keeps a skip-row horizontal jog in the gap above the child instead of through the middle row', () => {
    const from = getSkillTreeNodeCenter(parent, 1)
    const to = getSkillTreeNodeCenter(skipRowChild, 1)
    const startY = from.y + skillTreeNodeSizePx / 2
    const endY = to.y - skillTreeNodeSizePx / 2
    const midY = endY - skillTreeRowGapPx / 2
    const middleRowCenterY = getSkillTreeNodeCenter(
      { ...adjacentChild, row: 3, column: 3 },
      1,
    ).y

    expect(midY).toBeGreaterThan(middleRowCenterY)
    expect(getSkillTreeConnectorPath(parent, skipRowChild, 1)).toBe(
      `M ${from.x} ${startY} L ${from.x} ${midY} L ${to.x} ${midY} L ${to.x} ${endY}`,
    )
  })
})
