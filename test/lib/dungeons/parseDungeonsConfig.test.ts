import { describe, expect, it } from 'vitest'
import { parseDungeonsConfig } from '@/lib/dungeons/parseDungeonsConfig'

const validYaml = `
dungeons:
  - id: castle-of-dungeons
    name: Castle of Dungeons
    monsters:
      - monkey
      - pirate
`

describe('parseDungeonsConfig', () => {
  it('parses a valid dungeons yaml document', () => {
    const config = parseDungeonsConfig(validYaml)

    expect(config.dungeons).toHaveLength(1)
    expect(config.dungeons[0]).toEqual({
      id: 'castle-of-dungeons',
      name: 'Castle of Dungeons',
      monsters: ['monkey', 'pirate'],
    })
  })

  it('validates monster ids when knownMonsterIds is provided', () => {
    const config = parseDungeonsConfig(validYaml, {
      knownMonsterIds: new Set(['monkey', 'pirate']),
    })

    expect(config.dungeons[0]?.monsters).toEqual(['monkey', 'pirate'])
  })

  it('throws when a dungeon references an unknown monster id', () => {
    expect(() =>
      parseDungeonsConfig(validYaml, {
        knownMonsterIds: new Set(['monkey']),
      }),
    ).toThrow('references unknown monster id "pirate"')
  })

  it('throws when dungeon ids are duplicated', () => {
    const yaml = `
dungeons:
  - id: same-id
    name: First
    monsters:
      - monkey
  - id: same-id
    name: Second
    monsters:
      - monkey
`

    expect(() => parseDungeonsConfig(yaml)).toThrow('Dungeon ids must be unique.')
  })

  it('throws when dungeons is not a valid array', () => {
    expect(() => parseDungeonsConfig('dungeons: not-an-array')).toThrow(
      'Dungeons config "dungeons" must be an array of dungeons.',
    )
  })
})
