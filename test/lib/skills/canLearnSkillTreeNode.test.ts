import { describe, expect, it } from 'vitest'
import { canLearnSkillTreeNode } from '@/lib/skills/canLearnSkillTreeNode'
import type { SkillTreeLearnSkillNode } from '@/types/skills/skillTreeLearnSkillNode'

const rootNode: SkillTreeLearnSkillNode = {
  id: 'warrior-crushing-blow',
  row: 1,
  column: 1,
  maxRanks: 1,
  type: 'learn-skill',
  skillId: 'crushing-blow',
  requires: [],
}

const childNode: SkillTreeLearnSkillNode = {
  id: 'warrior-venom-cut',
  row: 2,
  column: 1,
  maxRanks: 1,
  type: 'learn-skill',
  skillId: 'venom-cut',
  requires: [{ nodeId: 'warrior-crushing-blow', points: 1 }],
}

describe('canLearnSkillTreeNode', () => {
  it('allows a root node when a skill point is unspent', () => {
    expect(canLearnSkillTreeNode({ node: rootNode, ranks: {}, unspentPoints: 1 })).toBe(true)
  })

  it('rejects a node when no skill points remain', () => {
    expect(canLearnSkillTreeNode({ node: rootNode, ranks: {}, unspentPoints: 0 })).toBe(false)
  })

  it('rejects a child node until its parent requirement is met', () => {
    expect(canLearnSkillTreeNode({ node: childNode, ranks: {}, unspentPoints: 1 })).toBe(false)
  })

  it('allows a child node after the parent is learned', () => {
    expect(
      canLearnSkillTreeNode({
        node: childNode,
        ranks: { 'warrior-crushing-blow': 1 },
        unspentPoints: 1,
      }),
    ).toBe(true)
  })

  it('rejects a node that already has max ranks', () => {
    expect(
      canLearnSkillTreeNode({
        node: rootNode,
        ranks: { 'warrior-crushing-blow': 1 },
        unspentPoints: 1,
      }),
    ).toBe(false)
  })

  it('allows another rank when the node is below max ranks', () => {
    expect(
      canLearnSkillTreeNode({
        node: { ...rootNode, maxRanks: 5 },
        ranks: { 'warrior-crushing-blow': 4 },
        unspentPoints: 1,
      }),
    ).toBe(true)
  })
})

