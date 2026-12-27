import { describe, expect, it } from 'vitest'
import { defaultSkillTreesConfig } from '@/config/default/loaders/skillTrees'
import { getSkillTreeConnectors } from '@/lib/skills/getSkillTreeConnectors'

describe('getSkillTreeConnectors', () => {
  it('creates an arrow for each parent requirement', () => {
    const tree = defaultSkillTreesConfig.skillTrees[0]
    expect(tree).toBeDefined()

    const connectors = getSkillTreeConnectors(tree!)
    expect(connectors).toContainEqual({
      fromNodeId: 'warrior-crushing-blow',
      toNodeId: 'warrior-venom-cut',
    })
    expect(connectors).toContainEqual({
      fromNodeId: 'warrior-crushing-blow',
      toNodeId: 'warrior-arcane-bolt',
    })
  })
})
