import { describe, expect, it } from 'vitest'
import { defaultSkillTreesConfig } from '@/config/default/loaders/skillTrees'
import { findSkillTreeNode } from '@/lib/skills/findSkillTreeNode'

describe('findSkillTreeNode', () => {
  it('returns the node with the given id', () => {
    const node = findSkillTreeNode(defaultSkillTreesConfig.skillTrees, 'warrior-crushing-blow')
    expect(node?.type).toBe('learn-skill')
    expect(node?.type === 'learn-skill' ? node.skillId : undefined).toBe('crushing-blow')
  })

  it('returns undefined when the node id is unknown', () => {
    expect(findSkillTreeNode(defaultSkillTreesConfig.skillTrees, 'missing-node')).toBeUndefined()
  })
})
