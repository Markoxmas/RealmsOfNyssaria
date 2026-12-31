import { describe, expect, it } from 'vitest'
import { parsePetsConfig } from '@/lib/pets/parsePetsConfig'

describe('parsePetsConfig', () => {
  it('parses a valid pet with buff abilities', () => {
    const config = parsePetsConfig(`
pets:
  - id: ember-kit
    name: Ember Kit
    icon: ember-kit
    description: Test pet.
    abilities:
      - id: ember-surge
        type: buff
        name: Ember Surge
        description: Faster attacks.
        icon: buff-ember-surge
        bonuses:
          - stat: atkSpeed
            value: 0.06
`)

    expect(config.pets[0]?.abilities[0]?.type).toBe('buff')
  })

  it('rejects duplicate pet ids', () => {
    expect(() =>
      parsePetsConfig(`
pets:
  - id: ember-kit
    name: A
    icon: a
    description: One
    abilities:
      - id: a1
        type: collect
        name: A
        description: A
        intervalSeconds: 5
        drops:
          - itemId: palm-log
            chance: 100
  - id: ember-kit
    name: B
    icon: b
    description: Two
    abilities:
      - id: b1
        type: collect
        name: B
        description: B
        intervalSeconds: 5
        drops:
          - itemId: palm-log
            chance: 100
`),
    ).toThrow(/unique/)
  })
})