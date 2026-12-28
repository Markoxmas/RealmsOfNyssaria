import { describe, expect, it } from 'vitest'
import { buildMapPartTilesYamlFromBuilder } from '@/dev/lib/mapBuilder/buildMapPartTilesYamlFromBuilder'
import { parseMapPartTilesConfig } from '@/lib/map/parseMapPartTilesConfig'

describe('buildMapPartTilesYamlFromBuilder', () => {
  it('merges terrain onto asset tiles and emits terrain-only cells', () => {
    const yaml = buildMapPartTilesYamlFromBuilder(
      [{ asset: 'castle', row: 1, col: 2 }],
      {
        '1,2': 'object',
        '0,0': 'grass',
      },
    )

    const config = parseMapPartTilesConfig(yaml)
    expect(config.tiles).toHaveLength(2)
    expect(config.tiles[0]).toMatchObject({
      row: 0,
      col: 0,
      terrainType: 'grass',
    })
    expect(config.tiles[0]?.asset).toBeUndefined()
    expect(config.tiles[1]).toMatchObject({
      asset: 'castle',
      row: 1,
      col: 2,
      terrainType: 'object',
    })
  })
})