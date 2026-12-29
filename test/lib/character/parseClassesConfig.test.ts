import { describe, expect, it } from 'vitest'
import { parseClassesConfig } from '@/lib/character/parseClassesConfig'

const testCombatResourceYaml = `
    combatResource:
      id: mp
      name: MP
      barColor: "#3b82f6"
      baseMax: 100`

const validYaml = `
defaultClassId: warrior

classes:
  - id: warrior
    name: Warrior
    description: Test warrior
    image: test-warrior
    primaryAttribute: str
    combatResource:
      id: rage
      name: Rage
      barColor: "#92400e"
      baseMax: 100
    subclasses:
      - id: protector
        name: Protector
        description: Test protector
      - id: berserker
        name: Berserker
        description: Test berserker
  - id: mage
    name: Mage
    description: Test mage
    image: test-mage
    primaryAttribute: int
    combatResource:
      id: mp
      name: MP
      barColor: "#3b82f6"
      baseMax: 100
    subclasses:
      - id: dark-mage
        name: Dark Mage
        description: Test dark mage
`

describe('parseClassesConfig', () => {
  it('parses classes and defaultClassId', () => {
    const config = parseClassesConfig(validYaml)

    expect(config.defaultClassId).toBe('warrior')
    expect(config.classes).toHaveLength(2)
    expect(config.classes[0]?.image).toBe('test-warrior')
    expect(config.classes[0]?.primaryAttribute).toBe('str')
    expect(config.classes[0]?.subclasses.map((subclass) => subclass.id)).toEqual([
      'protector',
      'berserker',
    ])
  })

  it('throws when defaultClassId is missing from classes', () => {
    const yaml = `
defaultClassId: paladin

classes:
  - id: warrior
    name: Warrior
    description: Test
    image: test
    primaryAttribute: str
${testCombatResourceYaml}
    subclasses:
      - id: protector
        name: Protector
        description: Test
`

    expect(() => parseClassesConfig(yaml)).toThrow('defaultClassId "paladin" is not defined')
  })

  it('throws when class ids duplicate', () => {
    const yaml = `
defaultClassId: warrior

classes:
  - id: warrior
    name: One
    description: Test
    image: test
    primaryAttribute: str
${testCombatResourceYaml}
    subclasses:
      - id: protector
        name: Protector
        description: Test
  - id: warrior
    name: Two
    description: Test
    image: test
    primaryAttribute: str
${testCombatResourceYaml}
    subclasses:
      - id: berserker
        name: Berserker
        description: Test
`

    expect(() => parseClassesConfig(yaml)).toThrow('class ids must be unique')
  })

  it('throws when primaryAttribute is invalid', () => {
    const yaml = `
defaultClassId: warrior

classes:
  - id: warrior
    name: Warrior
    description: Test
    primaryAttribute: luck
    subclasses:
      - id: protector
        name: Protector
        description: Test
`

    expect(() => parseClassesConfig(yaml)).toThrow('entry at index 0 is invalid')
  })

  it('throws when a class has no subclasses', () => {
    const yaml = `
defaultClassId: warrior

classes:
  - id: warrior
    name: Warrior
    description: Test
    image: test
    primaryAttribute: str
`

    expect(() => parseClassesConfig(yaml)).toThrow('entry at index 0 is invalid')
  })

  it('throws when subclass ids duplicate across classes', () => {
    const yaml = `
defaultClassId: warrior

classes:
  - id: warrior
    name: Warrior
    description: Test
    image: test
    primaryAttribute: str
${testCombatResourceYaml}
    subclasses:
      - id: protector
        name: Protector
        description: Test
  - id: mage
    name: Mage
    description: Test
    image: test
    primaryAttribute: int
${testCombatResourceYaml}
    subclasses:
      - id: protector
        name: Dark Mage
        description: Test
`

    expect(() => parseClassesConfig(yaml)).toThrow('subclass ids must be unique')
  })
})