import { describe, expect, it } from 'vitest'
import { getUnmetSkillTreeRequirementLabels } from '@/lib/skills/getUnmetSkillTreeRequirementLabels'
import type { SkillTree } from '@/types/skills/skillTree'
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

const rankedChildNode: SkillTreeLearnSkillNode = {
  id: 'warrior-rend',
  row: 3,
  column: 1,
  maxRanks: 1,
  type: 'learn-skill',
  skillId: 'rend',
  requires: [{ nodeId: 'warrior-venom-cut', points: 2 }],
}

const tree: SkillTree = {
  id: 'warrior',
  classId: 'warrior',
  subclassId: 'protector',
  name: 'Warrior',
  description: 'Test tree',
  nodes: [rootNode, childNode, rankedChildNode],
}

const skillNameByNodeId = {
  'warrior-crushing-blow': 'Crushing Blow',
  'warrior-venom-cut': 'Venom Cut',
  'warrior-rend': 'Rend',
}

describe('getUnmetSkillTreeRequirementLabels', () => {
  it('returns no labels when the node has no requirements', () => {
    expect(
      getUnmetSkillTreeRequirementLabels({
        node: rootNode,
        tree,
        ranks: {},
        skillNameByNodeId,
      }),
    ).toEqual([])
  })

  it('returns the parent skill name when the requirement is unmet', () => {
    expect(
      getUnmetSkillTreeRequirementLabels({
        node: childNode,
        tree,
        ranks: {},
        skillNameByNodeId,
      }),
    ).toEqual(['Crushing Blow'])
  })

  it('returns no labels after the parent requirement is met', () => {
    expect(
      getUnmetSkillTreeRequirementLabels({
        node: childNode,
        tree,
        ranks: { 'warrior-crushing-blow': 1 },
        skillNameByNodeId,
      }),
    ).toEqual([])
  })

  it('includes the required point count when more than one rank is needed', () => {
    expect(
      getUnmetSkillTreeRequirementLabels({
        node: rankedChildNode,
        tree,
        ranks: { 'warrior-venom-cut': 1 },
        skillNameByNodeId,
      }),
    ).toEqual(['2 points in Venom Cut'])
  })
})
