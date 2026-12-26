import { describe, expect, it } from 'vitest'
import { parseQuestsConfig } from '@/lib/quests/parseQuestsConfig'

const validYaml = `
quests:
  - id: test-quest
    title: Test Quest
    description:
      - One paragraph
    assignments:
      - type: kill
        description: Kill monkeys
        targetId: monkey
        amount: 1
    rewards: []
    exp: 0
`

describe('parseQuestsConfig', () => {
  it('parses valid quests yaml', () => {
    const config = parseQuestsConfig(validYaml)

    expect(config.quests[0]?.id).toBe('test-quest')
    expect(config.quests[0]?.assignments[0]?.type).toBe('kill')
  })

  it('parses optional lore pages', () => {
    const yaml = `
quests:
  - id: lore-quest
    title: Lore
    lore:
      - - text: Page one
      - - text: Page two
    description:
      - Briefing
    assignments:
      - type: kill
        description: Kill pirates
        targetId: pirate
        amount: 1
    rewards: []
    exp: 0
`

    const quest = parseQuestsConfig(yaml).quests[0]
    expect(quest?.lore).toHaveLength(2)
    expect(quest?.lore?.[0]).toEqual([{ text: 'Page one' }])
  })

  it('validates assignment targets when lookup maps are provided', () => {
    expect(() =>
      parseQuestsConfig(validYaml, {
        monstersById: { pirate: { id: 'pirate' } as never },
      }),
    ).toThrow('targets unknown monster "monkey"')
  })

  it('throws when quest ids duplicate', () => {
    const yaml = `
quests:
  - id: dup
    title: One
    description:
      - A
    assignments:
      - type: gather
        description: G
        targetId: palm-log
        amount: 1
    rewards: []
    exp: 0
  - id: dup
    title: Two
    description:
      - B
    assignments:
      - type: gather
        description: G
        targetId: palm-log
        amount: 1
    rewards: []
    exp: 0
`

    expect(() => parseQuestsConfig(yaml)).toThrow('quest ids must be unique')
  })
})
