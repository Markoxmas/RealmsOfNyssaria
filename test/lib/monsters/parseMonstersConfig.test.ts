import { describe, expect, it } from 'vitest'
import { parseMonstersConfig } from '@/lib/monsters/parseMonstersConfig'

const validYaml = `
monsters:
  - id: test-monkey
    name: Test Monkey
    level: 1
    hp: 10
    atk: 1
    speed: 1000
    lowAtk: 0.8
    highAtk: 1.2
    lowGold: 0
    highGold: 1
    exp: 5
    drops:
      - id: palm-log
        dropRate: 0.5
`

describe('parseMonstersConfig', () => {
  it('parses valid monsters yaml', () => {
    const config = parseMonstersConfig(validYaml)

    expect(config.monsters[0]?.id).toBe('test-monkey')
    expect(config.monsters[0]?.drops?.[0]?.id).toBe('palm-log')
  })

  it('validates drop item ids when knownItemIds is provided', () => {
    expect(() =>
      parseMonstersConfig(validYaml, { knownItemIds: new Set(['helmet']) }),
    ).toThrow('references unknown item id "palm-log"')
  })

  it('throws when monster ids duplicate', () => {
    const yaml = `
monsters:
  - id: dup
    name: A
    level: 1
    hp: 10
    atk: 1
    speed: 1000
    lowAtk: 1
    highAtk: 1
    lowGold: 0
    highGold: 0
    exp: 0
  - id: dup
    name: B
    level: 1
    hp: 10
    atk: 1
    speed: 1000
    lowAtk: 1
    highAtk: 1
    lowGold: 0
    highGold: 0
    exp: 0
`

    expect(() => parseMonstersConfig(yaml)).toThrow('monster ids must be unique')
  })
})
