import mapYaml from '../yaml/map.yaml?raw'
import { loadMapPartTilesById } from '@/config/default/loaders/mapParts'
import { buildMapGrid } from '@/lib/map/buildMapGrid'
import { parseMapConfig } from '@/lib/map/parseMapConfig'

export const defaultMapConfig = parseMapConfig(mapYaml)
export const defaultMapGrid = buildMapGrid(defaultMapConfig)
export const defaultMapPartTilesById = loadMapPartTilesById(
  defaultMapConfig.parts.map((part) => part.id),
  defaultMapConfig.tileGridSize,
)
