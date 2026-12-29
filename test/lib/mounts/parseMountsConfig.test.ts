import { describe, expect, it } from 'vitest'
import { parseMountsConfig } from '@/lib/mounts/parseMountsConfig'

const validYaml = `
mounts:
  - id: test-mount
    name: Test Mount
    icon: test-mount
    type: general
    speedIncreasePercent: 50
`

describe('parseMountsConfig', () => {
  it('parses a valid mounts yaml document', () => {
    const config = parseMountsConfig(validYaml)

    expect(config.mounts).toHaveLength(1)
    expect(config.mounts[0]).toEqual({
      id: 'test-mount',
      name: 'Test Mount',
      icon: 'test-mount',
      type: 'general',
      speedIncreasePercent: 50,
    })
  })

  it('accepts every mount type', () => {
    const yaml = `
mounts:
  - id: a
    name: A
    icon: a
    type: grass
    speedIncreasePercent: 0
  - id: b
    name: B
    icon: b
    type: desert
    speedIncreasePercent: 1
  - id: c
    name: C
    icon: c
    type: swamp
    speedIncreasePercent: 2
  - id: d
    name: D
    icon: d
    type: sea
    speedIncreasePercent: 3
  - id: e
    name: E
    icon: e
    type: mountain
    speedIncreasePercent: 4
`

    expect(parseMountsConfig(yaml).mounts).toHaveLength(5)
  })

  it('throws when mount ids are duplicated', () => {
    const yaml = `
mounts:
  - id: dup
    name: One
    icon: one
    type: general
    speedIncreasePercent: 10
  - id: dup
    name: Two
    icon: two
    type: grass
    speedIncreasePercent: 20
`

    expect(() => parseMountsConfig(yaml)).toThrow('mount ids must be unique')
  })

  it('throws when speedIncreasePercent is negative', () => {
    const yaml = `
mounts:
  - id: bad
    name: Bad
    icon: bad
    type: general
    speedIncreasePercent: -1
`

    expect(() => parseMountsConfig(yaml)).toThrow(
      'Mounts config "mounts" must be an array of mounts.',
    )
  })

  it('throws when mounts is not a valid array', () => {
    expect(() => parseMountsConfig('mounts: not-array')).toThrow(
      'Mounts config "mounts" must be an array of mounts.',
    )
  })
})