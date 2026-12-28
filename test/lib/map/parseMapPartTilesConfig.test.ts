import { describe, expect, it } from 'vitest'
import { parseMapPartTilesConfig } from '@/lib/map/parseMapPartTilesConfig'

const validYaml = `
tiles:
  - asset: palm-tree
    row: 0
    col: 1
    items:
      - palm-log
    monsterBattle:
      - monkey
    shop: palm-forest-trader
`

describe('parseMapPartTilesConfig', () => {
  it('parses valid tile placements', () => {
    const config = parseMapPartTilesConfig(validYaml)

    expect(config.tiles).toHaveLength(1)
    expect(config.tiles[0]?.items).toEqual(['palm-log'])
    expect(config.tiles[0]?.shop).toBe('palm-forest-trader')
  })

  it('throws when tiles is not a valid array', () => {
    expect(() => parseMapPartTilesConfig('tiles: not-array')).toThrow(
      'Map part tiles config "tiles" must be an array of tile placements.',
    )
  })

  it('parses terrain-only tile entries and terrainType on asset tiles', () => {
    const yaml = `
tiles:
  - row: 0
    col: 0
    terrainType: road
  - asset: castle
    row: 1
    col: 1
    terrainType: object
`

    const config = parseMapPartTilesConfig(yaml)

    expect(config.tiles[0]?.terrainType).toBe('road')
    expect(config.tiles[0]?.asset).toBeUndefined()
    expect(config.tiles[1]?.terrainType).toBe('object')
  })

  it('rejects invalid terrainType values', () => {
    const yaml = `
tiles:
  - row: 0
    col: 0
    terrainType: lava
`

    expect(() => parseMapPartTilesConfig(yaml)).toThrow(
      'Map part tiles config "tiles" must be an array of tile placements.',
    )
  })

  it('rejects invalid rotate values via parse failure', () => {
    const yaml = `
tiles:
  - asset: tree
    row: 0
    col: 0
    rotate: 5
`

    expect(() => parseMapPartTilesConfig(yaml)).toThrow(
      'Map part tiles config "tiles" must be an array of tile placements.',
    )
  })
})
