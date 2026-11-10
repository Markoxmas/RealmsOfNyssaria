import { describe, expect, it } from 'vitest'
import { parseProfessionItemsConfig } from '@/lib/items/parseProfessionItemsConfig'

const gatherYaml = `
items:
  - id: test-log
    name: Test Log
    subtype: woodcutting
    icon: log
    duration: 1000
    exp: 10
    level: 1
`

const craftOnlyYaml = `
items:
  - id: test-bar
    name: Test Bar
    subtype: smithing
    icon: bar
`

describe('parseProfessionItemsConfig', () => {
  it('parses gather profession items with duration, exp, and level', () => {
    const items = parseProfessionItemsConfig(gatherYaml)

    expect(items[0]).toMatchObject({
      id: 'test-log',
      type: 'profession',
      duration: 1000,
      exp: 10,
      level: 1,
    })
  })

  it('parses craft-only profession items without gather fields', () => {
    const items = parseProfessionItemsConfig(craftOnlyYaml)

    expect(items[0]).toEqual({
      id: 'test-bar',
      name: 'Test Bar',
      icon: 'bar',
      type: 'profession',
      subtype: 'smithing',
    })
  })

  it('throws when gather fields are only partially defined', () => {
    const yaml = `
items:
  - id: partial
    name: Partial
    subtype: mining
    icon: ore
    duration: 1000
`

    expect(() => parseProfessionItemsConfig(yaml)).toThrow('entry at index 0 is invalid')
  })
})
