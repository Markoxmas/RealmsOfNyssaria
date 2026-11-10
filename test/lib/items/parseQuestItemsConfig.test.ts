import { describe, expect, it } from 'vitest'
import { parseQuestItemsConfig } from '@/lib/items/parseQuestItemsConfig'

const validYaml = `
items:
  - id: quest-token
    name: Quest Token
    icon: token
`

describe('parseQuestItemsConfig', () => {
  it('parses valid quest items', () => {
    const items = parseQuestItemsConfig(validYaml)

    expect(items[0]).toEqual({
      id: 'quest-token',
      name: 'Quest Token',
      icon: 'token',
      type: 'quest',
    })
  })

  it('throws when items is not an array', () => {
    expect(() => parseQuestItemsConfig('items: {}')).toThrow(
      'Quest items config "items" must be an array.',
    )
  })

  it('throws when quest item ids duplicate', () => {
    const yaml = `
items:
  - id: dup
    name: One
    icon: a
  - id: dup
    name: Two
    icon: b
`

    expect(() => parseQuestItemsConfig(yaml)).toThrow('Quest item ids must be unique.')
  })
})
