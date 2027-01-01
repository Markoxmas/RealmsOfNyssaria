import { describe, expect, it } from 'vitest'
import { parseCraftsConfig } from '@/lib/professions/parseCraftsConfig'

const validYaml = `
crafts:
  - id: test-craft
    level: 1
    duration: 1000
    exp: 5
    materials:
      - id: sand-ore
        amount: 1
    output:
      - id: sand-bar
        amount: 1
`

describe('parseCraftsConfig', () => {
  it('parses valid crafts yaml', () => {
    const config = parseCraftsConfig(validYaml)

    expect(config.crafts[0]?.id).toBe('test-craft')
    expect(config.crafts[0]?.materials[0]?.amount).toBe(1)
  })

  it('validates item ids when itemsById is provided', () => {
    expect(() =>
      parseCraftsConfig(validYaml, {
        itemsById: {
          'sand-ore': {
            id: 'sand-ore',
            name: 'Sand Ore',
            icon: 'sandOre',
            type: 'profession',
            subtype: 'mining',
          },
        },
      }),
    ).toThrow('references unknown item "sand-bar"')
  })

  it('throws when craft ids duplicate', () => {
    const yaml = `
crafts:
  - id: dup
    level: 1
    duration: 1000
    exp: 0
    materials:
      - id: a
        amount: 1
    output:
      - id: b
        amount: 1
  - id: dup
    level: 1
    duration: 1000
    exp: 0
    materials:
      - id: a
        amount: 1
    output:
      - id: b
        amount: 1
`

    expect(() => parseCraftsConfig(yaml)).toThrow('craft ids must be unique')
  })
})
