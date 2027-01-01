import { describe, expect, it } from 'vitest'
import { defaultMapConfig } from '@/config/default/loaders/map'
import { defaultItemsById } from '@/config/default/loaders/items'
import { defaultMonstersById } from '@/config/default/loaders/monsters'
import { defaultMountsById } from '@/config/default/loaders/mounts'
import { defaultPetsById } from '@/config/default/loaders/pets'
import { defaultProfessionsById } from '@/config/default/loaders/professions'
import { defaultQuestsById } from '@/config/default/loaders/quests'
import { parseAchievementsConfig } from '@/lib/achievements/parseAchievementsConfig'

const mapPartIds = new Set(defaultMapConfig.parts.map((part) => part.id))

const parseOptions = {
  monstersById: defaultMonstersById,
  itemsById: defaultItemsById,
  professionsById: defaultProfessionsById,
  questsById: defaultQuestsById,
  petsById: defaultPetsById,
  mountsById: defaultMountsById,
  mapPartIds,
}

const validYaml = `
achievements:
  - id: monkey-slayer-i
    name: Monkey botherer
    description: Defeat 1 monkey.
    category: combat
    criteria:
      kind: monsterKills
      monsterId: monkey
      target: 1
`

describe('parseAchievementsConfig', () => {
  it('parses valid achievements yaml', () => {
    const config = parseAchievementsConfig(validYaml, parseOptions)

    expect(config.achievements).toHaveLength(1)
    expect(config.achievements[0]?.criteria).toEqual({
      kind: 'monsterKills',
      requirements: [{ monsterId: 'monkey', target: 1 }],
    })
  })

  it('rejects duplicate achievement ids', () => {
    const yaml = `
achievements:
  - id: duplicate
    name: One
    description: First
    category: combat
    criteria:
      kind: monsterKills
      monsterId: monkey
      target: 1
  - id: duplicate
    name: Two
    description: Second
    category: combat
    criteria:
      kind: monsterKills
      monsterId: monkey
      target: 5
`

    expect(() => parseAchievementsConfig(yaml, parseOptions)).toThrow(/Duplicate/)
  })

  it('parses itemsObtained criteria', () => {
    const yaml = `
achievements:
  - id: log-i
    name: Logs
    description: Obtain logs
    category: gathering
    criteria:
      kind: itemsObtained
      itemId: palm-log
      target: 1
`

    const achievement = parseAchievementsConfig(yaml, parseOptions).achievements[0]

    expect(achievement?.criteria).toEqual({
      kind: 'itemsObtained',
      requirements: [{ itemId: 'palm-log', target: 1 }],
    })
  })

  it('parses multi-requirement and companion criteria', () => {
    const yaml = `
achievements:
  - id: shore-patrol
    name: Shore
    description: Beach kills
    category: combat
    criteria:
      kind: monsterKills
      requirements:
        - monsterId: monkey
          target: 3
        - monsterId: pirate
          target: 2
  - id: pet-i
    name: Pet
    description: Own pet
    category: companions
    criteria:
      kind: petsOwned
      petId: ember-kit
  - id: mount-count
    name: Mounts
    description: Own mounts
    category: companions
    criteria:
      kind: mountsOwnedCount
      target: 2
`

    const achievements = parseAchievementsConfig(yaml, parseOptions).achievements
    expect(achievements[0]?.criteria).toEqual({
      kind: 'monsterKills',
      requirements: [
        { monsterId: 'monkey', target: 3 },
        { monsterId: 'pirate', target: 2 },
      ],
    })
    expect(achievements[1]?.criteria).toEqual({
      kind: 'petsOwned',
      requirements: [{ petId: 'ember-kit' }],
    })
    expect(achievements[2]?.criteria).toEqual({
      kind: 'mountsOwnedCount',
      target: 2,
    })
  })

  it('parses optional rewardItem', () => {
    const yaml = `
achievements:
  - id: rewarded
    name: Rewarded
    description: Has loot
    category: combat
    criteria:
      kind: monsterKills
      monsterId: monkey
      target: 1
    rewardItem:
      id: monkey-token
      amount: 3
`

    const config = parseAchievementsConfig(yaml, parseOptions)
    expect(config.achievements[0]?.rewardItem).toEqual({ id: 'monkey-token', amount: 3 })
  })

  it('rejects unknown rewardItem ids', () => {
    const yaml = `
achievements:
  - id: bad-reward
    name: Bad
    description: Bad
    category: combat
    criteria:
      kind: monsterKills
      monsterId: monkey
      target: 1
    rewardItem:
      id: not-an-item
      amount: 1
`

    expect(() => parseAchievementsConfig(yaml, parseOptions)).toThrow(/unknown item/)
  })

  it('rejects unknown monster ids', () => {
    const yaml = `
achievements:
  - id: bad-monster
    name: Bad
    description: Bad
    category: combat
    criteria:
      kind: monsterKills
      monsterId: "not-a-real-monster-xyz"
      target: 1
`

    expect(() =>
      parseAchievementsConfig(yaml, { ...parseOptions, monstersById: {} }),
    ).toThrow(/unknown monster/)
  })
})