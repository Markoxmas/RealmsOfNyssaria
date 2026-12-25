import { defaultShopsById } from '@/config/default/loaders/shops'
import { parseMapPartTilesConfig } from '@/lib/map/parseMapPartTilesConfig'
import { validateMapTilePlacement } from '@/lib/map/validateMapTilePlacement'
import { validateMapTileShopId } from '@/lib/map/validateMapTileShopId'
import type { MapTilePlacement } from '@/types/map/mapTilePlacement'

const knownShopIds = new Set(Object.keys(defaultShopsById))

const partTilesYamlModules = import.meta.glob<string>('../yaml/mapParts/*.yaml', {
  query: '?raw',
  import: 'default',
  eager: true,
})

/** Loads tile placements for each map part id from `yaml/mapParts/<id>.yaml`. */
export function loadMapPartTilesById(
  partIds: string[],
  tileGridSize: number,
): Record<string, MapTilePlacement[]> {
  const tilesById: Record<string, MapTilePlacement[]> = {}

  for (const partId of partIds) {
    const modulePath = `../yaml/mapParts/${partId}.yaml`
    const yamlText = partTilesYamlModules[modulePath]

    if (!yamlText) {
      tilesById[partId] = []
      continue
    }

    const config = parseMapPartTilesConfig(yamlText)
    for (const tile of config.tiles) {
      validateMapTilePlacement(tile, tileGridSize, partId)
      validateMapTileShopId(tile, knownShopIds, partId)
    }
    tilesById[partId] = config.tiles
  }

  return tilesById
}
