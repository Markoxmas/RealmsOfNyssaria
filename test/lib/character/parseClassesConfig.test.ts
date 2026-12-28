import { describe, expect, it } from 'vitest'
import { parseClassesConfig } from '@/lib/character/parseClassesConfig'

const validYaml = `
defaultClassId: warrior

classes:
  - id: warrior
    name: Warrior
    description: Test warrior
    primaryAttribute: str
  - id: mage
    name: Mage
    description: Test mage
    primaryAttribute: int
`

describe('parseClassesConfig', () => {
  it('parses classes and defaultClassId', () => {
    const config = parseClassesConfig(validYaml)

    expect(config.defaultClassId).toBe('warrior')
    expect(config.classes).toHaveLength(2)
    expect(config.classes[0]?.primaryAttribute).toBe('str')
  })

  it('throws when defaultClassId is missing from classes', () => {
    const yaml = `
defaultClassId: paladin

classes:
  - id: warrior
    name: Warrior
    description: Test
    primaryAttribute: str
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
  - id: warrior
    name: Two
    description: Test
    primaryAttribute: str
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
`

    expect(() => parseClassesConfig(yaml)).toThrow('entry at index 0 is invalid')
  })
})