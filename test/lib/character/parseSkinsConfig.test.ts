import { describe, expect, it } from 'vitest'
import { parseSkinsConfig } from '@/lib/character/parseSkinsConfig'

describe('parseSkinsConfig', () => {
  it('parses skins with id and image', () => {
    const config = parseSkinsConfig(`
skins:
  - id: female-mage-geared
    image: female-mage-geared-512
`)

    expect(config.skins).toEqual([
      { id: 'female-mage-geared', image: 'female-mage-geared-512' },
    ])
  })

  it('throws when skin ids duplicate', () => {
    expect(() =>
      parseSkinsConfig(`
skins:
  - id: duplicate
    image: a
  - id: duplicate
    image: b
`),
    ).toThrow('skin ids must be unique')
  })

  it('throws when skins is not an array', () => {
    expect(() => parseSkinsConfig('skins: not-array')).toThrow(
      'Skins config "skins" must be an array of skins.',
    )
  })
})