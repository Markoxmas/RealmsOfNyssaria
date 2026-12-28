import { describe, expect, it } from 'vitest'
import { defaultSkillTreesConfig } from '@/config/default/loaders/skillTrees'

describe('defaultSkillTreesConfig', () => {
  it('places the original testing skills on the dark mage tree', () => {
    const tree = defaultSkillTreesConfig.skillTrees.find((entry) => entry.id === 'dark-mage')
    expect(tree).toBeDefined()
    expect(tree?.subclassId).toBe('dark-mage')

    const treeSkillIds = new Set(
      tree!.nodes.flatMap((node) => {
        if (node.type === 'learn-skill') {
          return [node.skillId]
        }
        if (node.type === 'upgrade-skill') {
          return [node.grantsSkillId]
        }
        return []
      }),
    )
    for (const skillId of [
      'crushing-blow',
      'venom-cut',
      'arcane-bolt',
      'arcane-bolt-ignite',
      'rend',
      'whirlwind-channel',
      'ignite',
      'blizzard',
      'battle-shout',
      'marksmans-focus',
      'curse-of-weakness',
    ]) {
      expect(treeSkillIds.has(skillId)).toBe(true)
    }
  })

  it('gives every subclass a tree with four learnable skills except dark mage', () => {
    const treesBySubclassId = Object.fromEntries(
      defaultSkillTreesConfig.skillTrees.map((tree) => [tree.subclassId, tree]),
    )

    for (const subclassId of [
      'protector',
      'berserker',
      'elemental-mage',
      'bowmaster',
      'knifer',
    ]) {
      const tree = treesBySubclassId[subclassId]
      expect(tree).toBeDefined()
      const learnNodes = tree!.nodes.filter((node) => node.type === 'learn-skill')
      expect(learnNodes).toHaveLength(4)
    }
  })

  it('includes a five-rank Critical Power stat-bonus node', () => {
    const tree = defaultSkillTreesConfig.skillTrees.find((entry) => entry.id === 'dark-mage')
    const node = tree?.nodes.find((entry) => entry.id === 'warrior-critical-power')

    expect(node).toMatchObject({
      type: 'stat-bonus',
      maxRanks: 5,
      icon: 'powerUp',
      statBonuses: [
        { stat: 'critRate', value: 0.1 },
        { stat: 'critDamage', value: 0.2 },
      ],
    })
  })
})
