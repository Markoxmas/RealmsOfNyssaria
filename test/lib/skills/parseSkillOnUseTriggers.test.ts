import { describe, expect, it } from 'vitest'
import { parseSkillsConfig } from '@/lib/skills/parseSkillsConfig'

describe('parseSkillsConfig onUseTriggers', () => {
  it('parses valid proc triggers on primary skills', () => {
    const yaml = `
skills:
  - id: ignite
    name: Ignite
    icon: ignite
    skillType: dot
    cooldown: 0
    duration: 1000
    tickCount: 2
    baseDmg: 1
    coefficient: 1
    scalingStat: INT
  - id: bolt
    name: Bolt
    icon: bolt
    skillType: casting-spell
    cooldown: 0
    duration: 1000
    baseDmg: 5
    coefficient: 1
    scalingStat: INT
    onUseTriggers:
      - chance: 0.5
        skillId: ignite
        target: enemy
`
    const config = parseSkillsConfig(yaml)
    const bolt = config.skills.find((skill) => skill.id === 'bolt')
    expect(bolt?.skillType).toBe('casting-spell')
    if (bolt?.skillType === 'casting-spell') {
      expect(bolt.onUseTriggers).toEqual([
        { chance: 0.5, skillId: 'ignite', target: 'enemy' },
      ])
    }
  })

  it('rejects proc skills that are not dot or buff', () => {
    const yaml = `
skills:
  - id: other
    name: Other
    icon: other
    skillType: casting-spell
    cooldown: 0
    duration: 1000
    baseDmg: 5
    coefficient: 1
    scalingStat: INT
  - id: bolt
    name: Bolt
    icon: bolt
    skillType: casting-spell
    cooldown: 0
    duration: 1000
    baseDmg: 5
    coefficient: 1
    scalingStat: INT
    onUseTriggers:
      - chance: 0.5
        skillId: other
        target: enemy
`
    expect(() => parseSkillsConfig(yaml)).toThrow('must reference a dot or buff')
  })
})