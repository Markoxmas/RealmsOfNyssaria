import { describe, expect, it } from 'vitest'
import { parseMapConfig } from '@/lib/map/parseMapConfig'

const validYaml = `
size: 3
tileGridSize: 8
backgroundAsset: ocean
parts:
  - id: palm-beach
    name: Palm Beach
    row: 1
    col: 2
`

describe('parseMapConfig', () => {
  it('parses a valid map config document', () => {
    const config = parseMapConfig(validYaml)

    expect(config.size).toBe(3)
    expect(config.parts[0]?.id).toBe('palm-beach')
  })

  it('throws when size is not a positive integer', () => {
    expect(() =>
      parseMapConfig(`
tileGridSize: 4
backgroundAsset: x
parts: []
size: 0
`),
    ).toThrow('"size" must be a positive whole number')
  })

  it('throws when parts is not a valid array', () => {
    expect(() =>
      parseMapConfig(`
size: 2
tileGridSize: 4
backgroundAsset: bg
parts: bad
`),
    ).toThrow('"parts" must be an array of map parts')
  })
})
