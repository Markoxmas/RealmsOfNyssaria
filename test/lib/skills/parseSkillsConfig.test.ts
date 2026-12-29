import { describe, expect, it } from 'vitest'
import { parseSkillsConfig } from '@/lib/skills/parseSkillsConfig'

const fullExampleYaml = `
skills:
  - id: arcane-bolt
    name: Arcane Bolt
    icon: arcaneBolt
    skillType: casting-spell
    cooldown: 3000
    duration: 0
    baseDmg: 12
    coefficient: 1.4
    scalingStat: INT
  - id: rend
    name: Rend
    icon: rend
    skillType: dot
    cooldown: 7000
    duration: 9000
    tickCount: 3
    baseDmg: 5
    coefficient: 0.6
    scalingStat: STR
  - id: battle-shout
    name: Battle Shout
    icon: battleShout
    skillType: buff
    cooldown: 20000
    duration: 30000
    affected: self
    affectedStats:
      - stat: str
        amount: 5
      - stat: atk
        amount: 0.1
`

describe('parseSkillsConfig', () => {
  it('parses all skill types with normalized scaling stats', () => {
    const config = parseSkillsConfig(fullExampleYaml)

    expect(config.globalCooldownMs).toBe(1000)
    expect(config.skills).toHaveLength(3)
    const bolt = config.skills[0]
    const rend = config.skills[1]
    const shout = config.skills[2]
    expect(bolt?.skillType).toBe('casting-spell')
    if (bolt?.skillType === 'casting-spell') {
      expect(bolt.scalingStat).toBe('int')
    }
    expect(rend?.skillType).toBe('dot')
    if (shout?.skillType === 'buff') {
      expect(shout.affectedStats[0]?.amount).toBe(5)
    }
  })

  it('parses transferToNextTarget on dots and enemy buffs', () => {
    const yaml = `
skills:
  - id: ignite
    name: Ignite
    icon: ignite
    skillType: dot
    cooldown: 0
    duration: 12000
    tickCount: 4
    transferToNextTarget: true
    baseDmg: 3
    coefficient: 0.35
    scalingStat: INT
  - id: curse-of-weakness
    name: Curse
    icon: curse
    skillType: buff
    cooldown: 0
    duration: 12000
    affected: enemy
    transferToNextTarget: true
    affectedStats:
      - stat: def
        amount: -0.1
`
    const config = parseSkillsConfig(yaml)
    const ignite = config.skills[0]
    const curse = config.skills[1]
    expect(ignite?.skillType).toBe('dot')
    if (ignite?.skillType === 'dot') {
      expect(ignite.transferToNextTarget).toBe(true)
    }
    expect(curse?.skillType).toBe('buff')
    if (curse?.skillType === 'buff') {
      expect(curse.transferToNextTarget).toBe(true)
    }
  })

  it('rejects transferToNextTarget on self buffs', () => {
    const yaml = `
skills:
  - id: bad-shout
    name: Bad
    icon: bad
    skillType: buff
    cooldown: 0
    duration: 1000
    affected: self
    transferToNextTarget: true
    affectedStats:
      - stat: str
        amount: 1
`
    expect(() => parseSkillsConfig(yaml)).toThrow('entry at index 0 is invalid')
  })

  it('throws when dot is missing tickCount', () => {
    const yaml = `
skills:
  - id: bad-dot
    name: Bad
    icon: bad
    skillType: dot
    cooldown: 1000
    duration: 2000
    baseDmg: 1
    coefficient: 1
    scalingStat: INT
`
    expect(() => parseSkillsConfig(yaml)).toThrow('entry at index 0 is invalid')
  })

  it('throws when skill ids duplicate', () => {
    const yaml = `
skills:
  - id: dup
    name: A
    icon: a
    skillType: casting-spell
    cooldown: 0
    duration: 0
    baseDmg: 1
    coefficient: 1
    scalingStat: INT
  - id: dup
    name: B
    icon: b
    skillType: casting-spell
    cooldown: 0
    duration: 0
    baseDmg: 1
    coefficient: 1
    scalingStat: INT
`
    expect(() => parseSkillsConfig(yaml)).toThrow('skill ids must be unique')
  })
})