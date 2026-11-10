import { describe, expect, it } from 'vitest'
import { parseProfessionsConfig } from '@/lib/professions/parseProfessionsConfig'

const validGatherYaml = `
professions:
  - id: woodcutting
    name: Woodcutting
    kind: gather
    maxLevel: 10
    baseExp: 100
    expConst: 1.1
    items:
      - palm-log
`

describe('parseProfessionsConfig', () => {
  it('parses valid professions yaml', () => {
    const config = parseProfessionsConfig(validGatherYaml)

    expect(config.professions[0]?.kind).toBe('gather')
  })

  it('validates gather item references when itemsById is provided', () => {
    const itemsById = {
      'palm-log': {
        id: 'palm-log',
        name: 'Palm Log',
        icon: 'palmLog',
        type: 'profession' as const,
        subtype: 'woodcutting',
        duration: 1000,
        exp: 1,
        level: 1,
      },
    }

    expect(() => parseProfessionsConfig(validGatherYaml, { itemsById })).not.toThrow()
    expect(() =>
      parseProfessionsConfig(
        validGatherYaml.replace('palm-log', 'missing-log'),
        { itemsById },
      ),
    ).toThrow('references unknown item')
  })

  it('throws when profession ids duplicate', () => {
    const yaml = `
professions:
  - id: dup
    name: One
    kind: gather
    maxLevel: 10
    baseExp: 100
    expConst: 1
    items: []
  - id: dup
    name: Two
    kind: gather
    maxLevel: 10
    baseExp: 100
    expConst: 1
    items: []
`

    expect(() => parseProfessionsConfig(yaml)).toThrow('profession ids must be unique')
  })
})
