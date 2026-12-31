import { describe, expect, it } from 'vitest'
import { parsePetsConfig } from '@/lib/pets/parsePetsConfig'

describe('parsePetsConfig', () => {
  it('parses a valid pets array', () => {
    const config = parsePetsConfig(`
pets:
  - id: ember-kit
    name: Ember Kit
    icon: ember-kit
    ability: buff
    description: Helps you fight.
`)

    expect(config.pets).toHaveLength(1)
    expect(config.pets[0]?.ability).toBe('buff')
  })

  it('rejects duplicate pet ids', () => {
    expect(() =>
      parsePetsConfig(`
pets:
  - id: ember-kit
    name: A
    icon: ember-kit
    ability: buff
    description: One
  - id: ember-kit
    name: B
    icon: ember-kit
    ability: collect
    description: Two
`),
    ).toThrow(/unique/)
  })
})