import { describe, expect, it } from 'vitest'
import { defaultSkillTreesConfig } from '@/config/default/loaders/skillTrees'
import { findSkillTreeNode } from '@/lib/skills/findSkillTreeNode'

describe('findSkillTreeNode', () => {
  it('returns the node with the given id', () => {
    expect(
      findSkillTreeNode(defaultSkillTreesConfig.skillTrees, 'warrior-crushing-blow')?.skillId,
    ).toBe('crushing-blow')
  })

  it('returns undefined when the node id is unknown', () => {
    expect(findSkillTreeNode(defaultSkillTreesConfig.skillTrees, 'missing-node')).toBeUndefined()
  })
})
