import { describe, expect, it } from 'vitest'
import { parseMonstersConfig } from '@/lib/monsters/parseMonstersConfig'

const validYaml = `
monsters:
  - id: test-monkey
    name: Test Monkey
    image: test-monkey-portrait
    level: 1
    hp: 10
    atk: 1
    lowAtk: 0.8
    highAtk: 1.2
    lowGold: 0
    highGold: 1
    exp: 5
    skills:
      - crushing-blow
    drops:
      - id: palm-log
        dropRate: 0.5
`

describe('parseMonstersConfig', () => {
  it('parses valid monsters yaml', () => {
    const config = parseMonstersConfig(validYaml, {
      knownSkillIds: new Set(['crushing-blow']),
    })

    expect(config.monsters[0]?.id).toBe('test-monkey')
    expect(config.monsters[0]?.image).toBe('test-monkey-portrait')
    expect(config.monsters[0]?.drops?.[0]?.id).toBe('palm-log')
  })

  it('validates drop item ids when knownItemIds is provided', () => {
    expect(() =>
      parseMonstersConfig(validYaml, {
        knownItemIds: new Set(['helmet']),
        knownSkillIds: new Set(['crushing-blow']),
      }),
    ).toThrow('references unknown item id "palm-log"')
  })

  it('parses monster skill ids', () => {
    const yaml = `
monsters:
  - id: skilled-monkey
    name: Skilled Monkey
    image: skilled-monkey-portrait
    level: 1
    hp: 10
    atk: 1
    lowAtk: 1
    highAtk: 1
    lowGold: 0
    highGold: 0
    exp: 0
    skills:
      - crushing-blow
`
    const config = parseMonstersConfig(yaml, {
      knownSkillIds: new Set(['crushing-blow']),
    })

    expect(config.monsters[0]?.skills).toEqual(['crushing-blow'])
  })

  it('throws when a monster references an unknown skill id', () => {
    const yaml = `
monsters:
  - id: skilled-monkey
    name: Skilled Monkey
    image: skilled-monkey-portrait
    level: 1
    hp: 10
    atk: 1
    lowAtk: 1
    highAtk: 1
    lowGold: 0
    highGold: 0
    exp: 0
    skills:
      - missing-skill
`
    expect(() =>
      parseMonstersConfig(yaml, { knownSkillIds: new Set(['crushing-blow']) }),
    ).toThrow('unknown skill id "missing-skill"')
  })

  it('throws when monster ids duplicate', () => {
    const yaml = `
monsters:
  - id: dup
    name: A
    image: dup-a
    level: 1
    hp: 10
    atk: 1
    lowAtk: 1
    highAtk: 1
    lowGold: 0
    highGold: 0
    exp: 0
    skills:
      - crushing-blow
  - id: dup
    name: B
    image: dup-b
    level: 1
    hp: 10
    atk: 1
    lowAtk: 1
    highAtk: 1
    lowGold: 0
    highGold: 0
    exp: 0
    skills:
      - crushing-blow
`

    expect(() =>
      parseMonstersConfig(yaml, { knownSkillIds: new Set(['crushing-blow']) }),
    ).toThrow('monster ids must be unique')
  })
})