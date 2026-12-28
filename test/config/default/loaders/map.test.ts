import { describe, expect, it } from 'vitest'
import {
  defaultMapConfig,
  defaultMapPartTilesById,
} from '@/config/default/loaders/map'
import { mapBuilderAssetNames } from '@/dev/lib/mapBuilder/mapBuilderAssetCategories'
import type { MapTilePlacement } from '@/types/map/mapTilePlacement'

const knownMapAssets = new Set<string>(mapBuilderAssetNames)
const pathAssets = new Set(
  [...knownMapAssets].filter((asset) => asset.startsWith('path') || asset.startsWith('arrow')),
)

function tilesFor(partId: string): MapTilePlacement[] {
  return defaultMapPartTilesById[partId] ?? []
}

function tileAt(partId: string, row: number, col: number): MapTilePlacement | undefined {
  return tilesFor(partId).find((tile) => tile.row === row && tile.col === col)
}

function allPlaces() {
  return defaultMapConfig.parts.flatMap((part) =>
    tilesFor(part.id)
      .filter((tile): tile is MapTilePlacement & { place: string } => Boolean(tile.place))
      .map((tile) => ({ partId: part.id, tile })),
  )
}

describe('default map config', () => {
  it('loads four named parts on a 2x2 world grid', () => {
    expect(defaultMapConfig.size).toBe(2)
    expect(defaultMapConfig.parts.map((part) => part.name)).toEqual([
      'Verdant Marches',
      'Kingdom of Kings',
      'Sunscar Wastes',
      'Saltmere Reach',
    ])
  })

  it('authors terrain on every cell of every part', () => {
    for (const part of defaultMapConfig.parts) {
      const tiles = tilesFor(part.id)
      const keys = new Set(tiles.map((tile) => `${tile.row},${tile.col}`))

      expect(tiles).toHaveLength(defaultMapConfig.tileGridSize ** 2)
      expect(keys.size).toBe(tiles.length)
      expect(tiles.every((tile) => tile.terrainType !== undefined)).toBe(true)
    }
  })

  it('references only known map builder assets', () => {
    const unknown = defaultMapConfig.parts.flatMap((part) =>
      tilesFor(part.id)
        .map((tile) => tile.asset)
        .filter((asset): asset is string => Boolean(asset))
        .filter((asset) => !knownMapAssets.has(asset)),
    )

    expect(unknown).toEqual([])
  })

  it('puts each travel place on a landmark sprite rather than a road tile', () => {
    const roadPlaces = allPlaces().filter(
      ({ tile }) => !tile.asset || pathAssets.has(tile.asset) || tile.terrainType === 'road',
    )

    expect(roadPlaces).toEqual([])
  })

  it('keeps starter gathering, shop, combat, dungeon, and boss activities', () => {
    const places = allPlaces()
    const palmForest = places.find(({ tile }) => tile.place === 'Palm Forest')
    const sandstoneMine = places.find(({ tile }) => tile.place === 'Sandstone Mine')
    const monkeyHut = places.find(({ tile }) => tile.place === "Monkey's Hut")
    const pirateCove = places.find(({ tile }) => tile.place === 'Pirate Cove')
    const castle = places.find(({ tile }) => tile.place === 'Castle of Dungeons')
    const skullSanctum = places.find(({ tile }) => tile.place === 'Skull Sanctum')
    const highmarket = places.find(({ tile }) => tile.place === 'Highmarket')

    expect(palmForest?.tile.items).toEqual(['palm-log', 'super-palm-log'])
    expect(palmForest?.tile.shop).toBe('palm-forest-trader')
    expect(sandstoneMine?.tile.items).toEqual(['sand-ore'])
    expect(monkeyHut?.tile.monsterBattle).toEqual(['monkey'])
    expect(pirateCove?.tile.monsterBattle).toEqual(['pirate'])
    expect(castle?.tile.dungeons).toEqual(['castle-of-dungeons'])
    expect(skullSanctum?.tile.boss).toBe('dragon')
    expect(highmarket?.tile.shop).toBe('palm-forest-trader')
  })

  it('marks the dragon boss on the skull landmark', () => {
    const skullSanctum = allPlaces().find(({ tile }) => tile.place === 'Skull Sanctum')

    expect(skullSanctum?.tile.asset).toBe('skull')
    expect(skullSanctum?.tile.boss).toBe('dragon')
  })

  it('connects road tiles across neighboring part borders', () => {
    const verdantEast = tileAt('verdant-marches', 4, 9)
    const saltmereWest = tileAt('empty-land', 4, 0)
    const verdantSouth = tileAt('verdant-marches', 9, 4)
    const kingdomNorth = tileAt('kingdom-of-kings', 0, 4)
    const saltmereSouth = tileAt('empty-land', 9, 5)
    const sunscarNorth = tileAt('mines-of-the-deep', 0, 5)
    const kingdomEast = tileAt('kingdom-of-kings', 5, 9)
    const sunscarWest = tileAt('mines-of-the-deep', 5, 0)

    expect(verdantEast?.terrainType).toBe('road')
    expect(saltmereWest?.terrainType).toBe('road')
    expect(verdantSouth?.terrainType).toBe('road')
    expect(kingdomNorth?.terrainType).toBe('road')
    expect(saltmereSouth?.terrainType).toBe('road')
    expect(sunscarNorth?.terrainType).toBe('road')
    expect(kingdomEast?.terrainType).toBe('road')
    expect(sunscarWest?.terrainType).toBe('road')
  })
})
