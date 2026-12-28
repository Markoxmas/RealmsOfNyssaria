import { describe, expect, it } from 'vitest'
import { parseClassesConfig } from '@/lib/character/parseClassesConfig'

const validYaml = `
defaultClassId: warrior

classes:
  - id: warrior
    name: Warrior
    description: Test warrior
    primaryAttribute: str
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
    primaryAttribute: int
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
    primaryAttribute: str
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
    primaryAttribute: str
    subclasses:
      - id: protector
        name: Protector
        description: Test
  - id: warrior
    name: Two
    description: Test
    primaryAttribute: str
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
    primaryAttribute: str
    subclasses:
      - id: protector
        name: Protector
        description: Test
  - id: mage
    name: Mage
    description: Test
    primaryAttribute: int
    subclasses:
      - id: protector
        name: Dark Mage
        description: Test
`

    expect(() => parseClassesConfig(yaml)).toThrow('subclass ids must be unique')
  })
})