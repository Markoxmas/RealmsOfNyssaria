import mapYaml from './map.yaml?raw'
import { loadMapPartTilesById } from './loadMapPartTilesById'
import { buildMapGrid } from '@/lib/map/buildMapGrid'
import { parseMapConfig } from '@/lib/map/parseMapConfig'

export const defaultMapConfig = parseMapConfig(mapYaml)
export const defaultMapGrid = buildMapGrid(defaultMapConfig)
export const defaultMapPartTilesById = loadMapPartTilesById(
  defaultMapConfig.parts.map((part) => part.id),
  defaultMapConfig.tileGridSize,
)
