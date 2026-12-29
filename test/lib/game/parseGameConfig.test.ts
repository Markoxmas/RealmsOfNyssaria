import { describe, expect, it } from 'vitest'
import { parseGameConfig } from '@/lib/game/parseGameConfig'

const validTravelYaml = `
travel:
  referenceTravelSpeed: 10
  terrainMinutesPerTile:
    road: 1
    grass: 2
    desert: 3
    swamp: 3
    sea: 3
    mountain: 2
    object: 2
`

describe('parseGameConfig', () => {
  it('parses travel terrain minutes per tile', () => {
    const config = parseGameConfig(validTravelYaml)
    expect(config.travel.referenceTravelSpeed).toBe(10)
    expect(config.travel.terrainMinutesPerTile.road).toBe(1)
    expect(config.travel.terrainMinutesPerTile.grass).toBe(2)
  })

  it('requires every map terrain type', () => {
    expect(() =>
      parseGameConfig(`
travel:
  referenceTravelSpeed: 10
  terrainMinutesPerTile:
    road: 1
`),
    ).toThrow(/grass/)
  })
})