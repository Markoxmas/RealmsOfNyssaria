import { describe, expect, it } from 'vitest'
import { parseSkillTreesConfig } from '@/lib/skills/parseSkillTreesConfig'

const knownSkillIds = new Set(['crushing-blow', 'venom-cut', 'arcane-bolt', 'arcane-bolt-ignite'])
const knownClassIds = new Set(['warrior', 'mage', 'ranger'])
const knownSubclassKeys = new Set(['warrior:protector', 'mage:dark-mage'])

function parseTrees(yaml: string) {
  return parseSkillTreesConfig(yaml, { knownSkillIds, knownClassIds, knownSubclassKeys })
}

const validYaml = `
skillTrees:
  - id: warrior
    classId: warrior
    subclassId: protector
    name: Warrior
    description: Example tree
    nodes:
      - id: warrior-crushing-blow
        row: 1
        column: 1
        maxRanks: 1
        type: learn-skill
        skillId: crushing-blow
      - id: warrior-venom-cut
        row: 2
        column: 1
        maxRanks: 1
        type: learn-skill
        skillId: venom-cut
        requires:
          - nodeId: warrior-crushing-blow
            points: 1
`

describe('parseSkillTreesConfig', () => {
  it('parses a learn-skill tree with parent requirements', () => {
    const config = parseTrees(validYaml)

    expect(config.skillTrees).toHaveLength(1)
    expect(config.skillTrees[0]?.nodes[1]?.requires).toEqual([
      { nodeId: 'warrior-crushing-blow', points: 1 },
    ])
  })

  it('throws when a node references an unknown skill id', () => {
    const yaml = validYaml.replace('skillId: venom-cut', 'skillId: missing-skill')

    expect(() => parseTrees(yaml)).toThrow(
      'Skill trees config entry at index 0 is invalid.',
    )
  })

  it('throws when a requirement points at a missing node', () => {
    const yaml = validYaml.replace('nodeId: warrior-crushing-blow', 'nodeId: missing-node')

    expect(() => parseTrees(yaml)).toThrow(
      'Skill trees config entry at index 0 is invalid.',
    )
  })

  it('parses an upgrade-skill node that replaces a known skill', () => {
    const yaml = `
skillTrees:
  - id: warrior
    classId: warrior
    subclassId: protector
    name: Warrior
    description: Example tree
    nodes:
      - id: warrior-arcane-bolt
        row: 1
        column: 1
        maxRanks: 1
        type: learn-skill
        skillId: arcane-bolt
      - id: warrior-arcane-bolt-ignite
        row: 2
        column: 1
        maxRanks: 1
        type: upgrade-skill
        replacesSkillId: arcane-bolt
        grantsSkillId: arcane-bolt-ignite
        description: Arcane Bolt has a 50% chance to Ignite the enemy.
        requires:
          - nodeId: warrior-arcane-bolt
            points: 1
`

    const config = parseTrees(yaml)
    const upgrade = config.skillTrees[0]?.nodes[1]

    expect(upgrade).toMatchObject({
      type: 'upgrade-skill',
      replacesSkillId: 'arcane-bolt',
      grantsSkillId: 'arcane-bolt-ignite',
    })
  })

  it('parses a stat-bonus node with per-rank bonuses', () => {
    const yaml = `
skillTrees:
  - id: warrior
    classId: warrior
    subclassId: protector
    name: Warrior
    description: Example tree
    nodes:
      - id: warrior-crushing-blow
        row: 1
        column: 1
        maxRanks: 1
        type: learn-skill
        skillId: crushing-blow
      - id: warrior-critical-power
        row: 2
        column: 1
        maxRanks: 5
        type: stat-bonus
        name: Critical Power
        icon: powerUp
        description: Each point increases crit rate by 10% and crit damage by 20%.
        requires:
          - nodeId: warrior-crushing-blow
            points: 1
        statBonuses:
          - stat: critRate
            value: 0.1
          - stat: critDamage
            value: 0.2
`

    const config = parseTrees(yaml)
    const statNode = config.skillTrees[0]?.nodes[1]

    expect(statNode).toMatchObject({
      type: 'stat-bonus',
      maxRanks: 5,
      name: 'Critical Power',
      icon: 'powerUp',
      statBonuses: [
        { stat: 'critRate', value: 0.1 },
        { stat: 'critDamage', value: 0.2 },
      ],
    })
  })

  it('throws when a stat-bonus node has an unknown stat id', () => {
    const yaml = `
skillTrees:
  - id: warrior
    classId: warrior
    subclassId: protector
    name: Warrior
    description: Example tree
    nodes:
      - id: warrior-critical-power
        row: 1
        column: 1
        maxRanks: 5
        type: stat-bonus
        name: Critical Power
        icon: powerUp
        description: Each point increases crit rate.
        statBonuses:
          - stat: notAStat
            value: 0.1
`

    expect(() => parseTrees(yaml)).toThrow(
      'Skill trees config entry at index 0 is invalid.',
    )
  })

  it('throws when two nodes share the same row and column', () => {
    const yaml = `
skillTrees:
  - id: warrior
    classId: warrior
    subclassId: protector
    name: Warrior
    description: Example tree
    nodes:
      - id: warrior-crushing-blow
        row: 1
        column: 1
        maxRanks: 1
        type: learn-skill
        skillId: crushing-blow
      - id: warrior-venom-cut
        row: 1
        column: 1
        maxRanks: 1
        type: learn-skill
        skillId: venom-cut
`

    expect(() => parseTrees(yaml)).toThrow(
      'Skill trees config entry at index 0 is invalid.',
    )
  })

  it('throws when subclassId does not belong to the tree class', () => {
    const yaml = validYaml.replace('subclassId: protector', 'subclassId: dark-mage')

    expect(() => parseTrees(yaml)).toThrow(
      'Skill trees config entry at index 0 is invalid.',
    )
  })
})
