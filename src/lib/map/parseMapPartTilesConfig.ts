import { isMapTerrainType } from '@/lib/map/isMapTerrainType'
import { parse } from 'yaml'
import type { MapPartTilesConfig } from '@/types/map/mapPartTilesConfig'
import type { MapTilePlacement } from '@/types/map/mapTilePlacement'

type RawMapPartTilesConfig = {
  tiles?: unknown
}

function isNonEmptyString(value: unknown): value is string {
  return typeof value === 'string' && value.length > 0
}

function isMapTilePlacement(value: unknown): value is MapTilePlacement {
  if (typeof value !== 'object' || value === null) {
    return false
  }

  const tile = value as Record<string, unknown>
  const hasValidPlace =
    tile.place === undefined ||
    (typeof tile.place === 'string' && tile.place.length > 0)
  const hasValidRotate =
    tile.rotate === undefined ||
    (typeof tile.rotate === 'number' &&
      Number.isInteger(tile.rotate) &&
      tile.rotate >= 1 &&
      tile.rotate <= 3)
  const hasValidItems =
    tile.items === undefined ||
    (Array.isArray(tile.items) && tile.items.every(isNonEmptyString))
  const hasValidMonsterBattle =
    tile.monsterBattle === undefined ||
    (Array.isArray(tile.monsterBattle) && tile.monsterBattle.every(isNonEmptyString))
  const hasValidDungeons =
    tile.dungeons === undefined ||
    (Array.isArray(tile.dungeons) && tile.dungeons.every(isNonEmptyString))
  const hasValidBoss = tile.boss === undefined || isNonEmptyString(tile.boss)
  const hasValidShop = tile.shop === undefined || isNonEmptyString(tile.shop)
  const hasValidAsset =
    tile.asset === undefined ||
    (typeof tile.asset === 'string' && tile.asset.length > 0)
  const hasValidTerrainType =
    tile.terrainType === undefined || isMapTerrainType(tile.terrainType)
  const hasAssetOrTerrain =
    (typeof tile.asset === 'string' && tile.asset.length > 0) ||
    isMapTerrainType(tile.terrainType)

  return (
    hasAssetOrTerrain &&
    hasValidAsset &&
    hasValidTerrainType &&
    typeof tile.row === 'number' &&
    Number.isInteger(tile.row) &&
    typeof tile.col === 'number' &&
    Number.isInteger(tile.col) &&
    hasValidPlace &&
    hasValidRotate &&
    hasValidItems &&
    hasValidMonsterBattle &&
    hasValidDungeons &&
    hasValidBoss &&
    hasValidShop
  )
}

export function parseMapPartTilesConfig(yamlText: string): MapPartTilesConfig {
  const raw = parse(yamlText) as RawMapPartTilesConfig

  if (!Array.isArray(raw.tiles) || !raw.tiles.every(isMapTilePlacement)) {
    throw new Error('Map part tiles config "tiles" must be an array of tile placements.')
  }

  return {
    tiles: raw.tiles,
  }
}
