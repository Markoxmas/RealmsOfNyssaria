import mapYaml from './map.yaml?raw'
import { buildMapGrid } from '@/lib/buildMapGrid'
import { parseMapConfig } from '@/lib/parseMapConfig'

export const defaultMapConfig = parseMapConfig(mapYaml)
export const defaultMapGrid = buildMapGrid(defaultMapConfig)
